"""Browser regression tests. Run with python -m unittest discover -s tests -v.

Requires Python Playwright and Chromium (or Playwright's installed Chromium).
Set GAME_URL to run against an already served copy, including the Pages site.
"""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import os
from pathlib import Path
import shutil
from threading import Thread
import unittest

from playwright.sync_api import expect, sync_playwright


class StaticFiles(SimpleHTTPRequestHandler):
    def log_message(self, fmt, *args):
        pass


class GameTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        super().setUpClass()
        cls.base_url = os.environ.get("GAME_URL")
        if not cls.base_url:
            root = Path(__file__).resolve().parents[1]
            handler = partial(StaticFiles, directory=str(root.parent))
            server = ThreadingHTTPServer(("127.0.0.1", 0), handler)
            thread = Thread(target=server.serve_forever, daemon=True)
            thread.start()
            cls.addClassCleanup(server.server_close)
            cls.addClassCleanup(thread.join)
            cls.addClassCleanup(server.shutdown)
            cls.base_url = f"http://127.0.0.1:{server.server_port}/{root.name}/"

        api = sync_playwright().start()
        cls.addClassCleanup(api.stop)
        cls.browser = api.chromium.launch(
            executable_path=os.environ.get("CHROME_BIN") or shutil.which("chromium"),
            args=["--no-sandbox"],
        )
        cls.addClassCleanup(cls.browser.close)

    def visit(self, *, touch=False, keyboard=False, snapshot=None):
        context = self.browser.new_context(
            viewport={"width": 360 if touch else 1200, "height": 780},
            storage_state=snapshot,
            has_touch=touch,
            is_mobile=touch,
            reduced_motion="reduce",
            locale="de-DE",
        )
        self.addCleanup(context.close)
        self.page = context.new_page()
        self.page.set_default_timeout(4000)
        self.errors = []
        errors = self.errors
        self.page.on("pageerror", lambda error: errors.append(str(error)))
        self.page.on("response", lambda r: errors.append(f"{r.status} {r.url}")
                     if r.status >= 400 and r.url.startswith(self.base_url) else None)
        response = self.page.goto(self.base_url)
        self.assertTrue(response and response.ok, f"HTTP response at {self.base_url}: {response}")
        self.addCleanup(self.assertEqual, self.errors, [])
        self.main = self.page.locator("#game")
        self.touch = touch
        self.keyboard = keyboard
        return self.page

    def activate(self, control):
        if self.keyboard:
            self.tab_to(control)
            self.page.keyboard.press("Enter")
        elif self.touch:
            control.tap()
        else:
            control.click()

    def tab_to(self, control):
        """Reach the actual visible control with normal forward keyboard navigation."""
        for _ in range(65):
            if control.evaluate("(el) => document.activeElement === el"):
                return
            self.page.keyboard.press("Tab")
        self.fail(f"Tab key could not reach {control}")

    def continue_saved_game(self):
        resume = self.page.get_by_role("button", name="Ermittlung fortsetzen")
        if resume.count() and resume.is_visible():
            self.activate(resume)

    def check_width(self):
        self.assertTrue(self.page.evaluate(
            "document.documentElement.scrollWidth <= document.documentElement.clientWidth"
        ), f"Page overflow at {self.page.url}")

    def begin(self, name="Tertia"):
        field = self.page.get_by_label("Dein Name auf der Wachstafel")
        if self.keyboard:
            self.tab_to(field)
            self.page.keyboard.press("ControlOrMeta+a")
            self.page.keyboard.type(name)
            self.page.keyboard.press("Enter")
        else:
            field.fill(name)
            self.activate(self.page.get_by_role("button", name="Ermittlung beginnen"))
        expect(field).not_to_be_attached()

    def test_cover_and_historical_sources(self):
        self.visit(touch=True)
        expect(self.page.get_by_label("Dein Name auf der Wachstafel")).to_have_value("Livia")
        self.check_width()
        self.activate(self.page.locator("summary").filter(has_text="Backstube"))
        expect(self.main.locator("details[open]")).to_contain_text("Backstube")
        self.activate(self.page.locator("#sources"))
        expect(self.page).to_have_url(self.base_url.rstrip("/") + "/sources.html")
        self.assertGreater(self.page.locator("main a[href^='https://']").count(), 2)
        self.check_width()
        self.page.go_back()
        expect(self.page.locator("#player-name")).to_be_visible()

    def test_illustrations_fit_portrait_landscape_and_desktop(self):
        page = self.visit(touch=True)
        self.begin()
        # Exercise the actual scene frames, including separate images shown
        # after a choice. On short screens an image must fit without cropping.
        page.evaluate("""async () => {
          const {scenes} = await import('./story.js');
          const {scenePresentation} = await import('./visual.js');
          const game = document.querySelector('#game');
          for (const scene of Object.values(scenes)) {
            scenePresentation(game, {...scene, paragraphs: []});
            if (scene.resultArt) {
              scenePresentation(game, {art:scene.resultArt, alt:scene.resultAlt, title:scene.title});
            }
          }
          await Promise.all([...document.images].map(img => img.decode()));
        }""")
        for width, height in [(320, 620), (390, 844), (844, 390), (1440, 900)]:
            with self.subTest(width=width, height=height):
                page.set_viewport_size({"width":width, "height":height})
                self.check_width()
                frames = self.main.locator(".scene-plate img")
                self.assertGreaterEqual(frames.count(), 8)
                self.assertEqual(frames.evaluate_all("""imgs => imgs.filter(img => {
                  const r = img.getBoundingClientRect();
                  return !img.alt || !img.naturalWidth || r.width < 1 || r.height < 1 ||
                    r.left < 0 || r.right > innerWidth || r.height > innerHeight ||
                    getComputedStyle(img).objectFit !== 'contain';
                }).map(img => img.src)"""), [])

    def test_keyboard_name_and_tablet(self):
        self.visit()
        self.page.keyboard.press("Tab")
        expect(self.page.locator(".skip")).to_be_focused()
        self.page.keyboard.press("Enter")
        expect(self.main).to_be_focused()
        name = self.page.get_by_label("Dein Name auf der Wachstafel")
        self.tab_to(name)
        self.page.keyboard.press("ControlOrMeta+a")
        self.page.keyboard.type("Tertia")
        self.page.keyboard.press("Enter")
        expect(name).not_to_be_attached()
        journal = self.page.locator("#journal")
        self.tab_to(journal)
        self.page.keyboard.press("Enter")
        panel = self.page.get_by_role("dialog")
        expect(panel).to_be_visible()
        expect(panel).to_contain_text("Tertia")
        leaves = panel.locator(".tallies")
        expect(leaves.first.locator("i")).to_have_count(12)
        expect(leaves.last.locator("i")).to_have_count(9)
        self.page.keyboard.press("Escape")
        expect(panel).not_to_be_visible()
        expect(journal).to_be_focused()

    def story_path(self, route, choices):
        if route == "ship":
            labels = [
                ("Felix seine Zwölf besiegeln lassen", "Dama unter vier Augen sprechen"),
                ("Tertius seine Fahrt erzählen und bezeugen lassen", "Ihm den Platz in der Lohnschlange lassen"),
                ("Die Auszahlung abwarten und den Auftrag prüfen", "Die Lohntafel geschlossen lassen"),
            ]
        else:
            labels = [
                ("Die Scherbe lösen und ins Licht halten", "Prima beim Aufladen helfen"),
                ("Mit Prima die erste Fahrt nachzeichnen", "Den Ofenschieber für deine Mutter nehmen"),
                ("Das Korbzeichen prüfen und die Brote herausgeben", "Die kleine Reihe aufheben und mit Prima zurückfahren"),
            ]
        for options, pick in zip(labels, choices, strict=True):
            self.activate(self.main.get_by_role("button", name=options[pick]))
            self.continue_after_choice()

    def test_all_route_dialogue_variants(self):
        self.visit()
        # Snapshot the words a figure actually speaks on every branch, including
        # conditional lines. The two routes each have twelve possible transcripts.
        transcripts = self.page.evaluate("""async () => {
          const {scenes} = await import('./story.js');
          const completed = [];
          function walk(key, state, spoken, picks) {
            if (key === 'board') {
              completed.push({state, text: spoken.join(' '), picks});
              return;
            }
            const scene = scenes[key];
            const words = scene.paragraphs.map(p => typeof p === 'function' ? p(state) : p);
            scene.choices.forEach((choice, pick) => {
              const next = {
                ...state,
                found: [...state.found, ...(choice.gives || [])],
                flags: choice.flag ? [...state.flags, choice.flag] : state.flags,
              };
              walk(choice.to, next, [...spoken, ...words, choice.result || ''], [...picks, pick]);
            });
          }
          for (const route of ['ship', 'store']) {
            walk(route + '1', {route, name: 'Tertia', found: ['counts'], flags: []}, [], []);
          }
          return completed;
        }""")
        self.assertEqual(len(transcripts), 24)
        for transcript in transcripts:
            state, picks = transcript["state"], transcript["picks"]
            words = transcript["text"]
            with self.subTest(route=state["route"], picks=picks):
                if state["route"] == "ship":
                    possible = ["sealShip", "handoff", "orderShip"]
                    self.assertNotIn("Primas Empfangszeichen", words)
                    self.assertEqual("Dama hat recht behalten" in words, picks[0] == 1)
                    self.assertEqual("Tertius jeden Satz" in words, picks[1] == 0)
                    self.assertEqual("queueWitness" in state["flags"], picks[1] == 2)
                    self.assertEqual("Ich hab den Karren schicken lassen" in words, picks[2] == 0)
                else:
                    possible = ["sherd", "delivery", "orderOven"]
                    self.assertNotIn("Lohntafel", words)
                    self.assertNotIn("Tertius", words)
                    self.assertEqual("Wo der Sack dich getroffen hat" in words, picks[0] == 1)
                    self.assertEqual("Primas Empfangszeichen" in words, picks[1] != 1)
                    self.assertEqual("ovenWitness" in state["flags"], picks[1] == 2)
                    self.assertEqual("Die Zeile für den Ersatz ist leer" in words, picks[2] == 0)
                expected = {"counts"} | {key for key, index in zip(possible, picks) if index != 1}
                self.assertEqual(set(state["found"]), expected)

    def inspect_harbor(self, *, all_spots):
        expect(self.main.get_by_role("heading", name="Spuren am Kai")).to_be_visible()
        next_step = self.main.locator(".activity-next")
        expect(next_step).to_be_disabled()
        spots = ["Der Fahrweg"] if not all_spots else ["Die Planke", "Der Fahrweg", "Der Messtisch"]
        for spot in spots:
            hotspot = self.main.get_by_role("button", name=spot + " im Bild untersuchen")
            self.activate(hotspot)
            expect(hotspot).to_have_attribute("aria-pressed", "true")
            expect(next_step).to_be_enabled()
        self.activate(next_step)

    def set_fill(self, side, title):
        field = self.main.get_by_role("group", name=side + " Hohlmaß")
        # Use the visible label, also when the native input is styled as a segment.
        self.activate(field.locator("label").filter(has_text=title))

    def measure(self, *, all_fills=False):
        expect(self.main.get_by_role("heading", name="Eine Handbreit Korn")).to_be_visible()
        fills = {"Unter Rand": 12, "Gestrichen": 16, "Gehäuft": 20}
        pairs = [(a, b) for a in fills for b in fills] if all_fills else [("Gestrichen", "Gestrichen")]
        for a, b in pairs:
            self.set_fill("Linkes", a)
            self.set_fill("Rechtes", b)
            self.activate(self.main.locator(".activity-pour"))
            expect(self.main.locator(".activity-reading")).to_have_text([
                f"{fills[a]} Sextarii im Messbecher", f"{fills[b]} Sextarii im Messbecher",
            ])
            amounts = [12 * fills[fill] // 16 for fill in (a, b)]
            expect(self.main.locator(".activity-tally strong")).to_have_text(
                [f"{amount} Modii" for amount in amounts])
            self.assertEqual(self.main.locator(".activity-tally").evaluate_all(
                "rows => rows.map(row => row.querySelectorAll('.is-full').length)"), amounts)
            difference = abs(fills[a] - fills[b])
            if difference:
                expect(self.main.get_by_role("status")).to_contain_text(f"{difference} Sextarii Unterschied")
            elif a == "Gestrichen":
                expect(self.main.get_by_role("status")).to_contain_text("Zwei gestrichene Maße")
        self.page.reload()
        self.continue_saved_game()
        expect(self.main.locator(".activity-reading")).to_have_text([
            f"{fills[a]} Sextarii im Messbecher", f"{fills[b]} Sextarii im Messbecher",
        ])
        self.activate(self.main.locator(".activity-next"))

    def check_tablet(self, expected):
        self.activate(self.page.locator("#journal"))
        panel = self.page.get_by_role("dialog")
        expect(panel).to_be_visible()
        expect(panel).to_contain_text("Tertia")
        titles = self.page.evaluate("""async () => {
          const {evidence} = await import('./story.js');
          return Object.fromEntries(Object.entries(evidence).map(([id, value]) => [id, value.title]));
        }""")
        content = panel.inner_text()
        self.assertEqual({key for key, title in titles.items() if title in content}, expected)
        self.activate(panel.get_by_role("button", name="Schließen"))
        expect(panel).not_to_be_visible()

    def link(self, claim, picks, expected_word=None):
        self.activate(self.main.locator(f"[data-claim='{claim}']"))
        boxes = self.main.get_by_role("checkbox")
        for check in boxes.all():
            should_check = check.get_attribute("value") in picks
            if check.is_checked() != should_check:
                label = check.locator("..")
                self.activate(label)
        self.activate(self.main.locator(".board-check"))
        if expected_word:
            expect(self.main.get_by_role("status")).to_contain_text(expected_word)

    def continue_after_choice(self):
        self.activate(self.main.locator("[data-action='continue']"))

    def investigate(self, route, choices, *, thorough=False):
        self.begin()
        expect(self.main).to_contain_text("Tertia")
        self.activate(self.main.locator("[data-action='harbor']"))
        self.inspect_harbor(all_spots=thorough)
        if thorough:
            self.measure(all_fills=route == "ship")
        else:
            self.activate(self.main.locator(".activity-next"))
        self.activate(self.main.locator(f"[data-route='{route}']"))
        self.story_path(route, choices)
        self.check_width()

    def choose_radio(self, group, value):
        control = self.main.locator(f"input[name='{group}'][value='{value}']")
        self.assertTrue(control.is_enabled())
        if self.keyboard:
            group_inputs = self.main.locator(f"input[name='{group}']:enabled")
            checked = group_inputs.evaluate_all(
                "(inputs) => inputs.findIndex(input => input.checked)"
            )
            self.tab_to(group_inputs.nth(max(0, checked)))
            for _ in range(group_inputs.count()):
                if control.evaluate("el => el === document.activeElement"):
                    self.page.keyboard.press("Space")
                    break
                self.page.keyboard.press("ArrowRight")
        else:
            self.activate(control.locator(".."))
        expect(control).to_be_checked()

    def sign(self, record, stand, guess="open"):
        self.choose_radio("record", record)
        self.choose_radio("guess", guess)
        self.choose_radio("stand", stand)
        self.activate(self.main.locator("[data-action='sign']"))
        receipt = self.main.locator("#rechnung")
        expect(receipt).to_be_visible()
        expect(receipt).to_contain_text("Tertia")
        self.check_width()
        return self.main.inner_text()

    def test_ship_endings_and_persistence(self):
        self.full_route_endings("ship")

    def test_store_endings_on_touch(self):
        self.full_route_endings("store")

    def full_route_endings(self, route):
        self.visit(touch=route == "store")
        self.investigate(route, [0, 0, 0], thorough=True)
        unique = ({"sealShip", "handoff", "orderShip"} if route == "ship"
                  else {"sherd", "delivery", "orderOven"})
        observations = {"counts", "tracks", "cord", "rim", "level"} | unique
        if route == "ship":
            observations.add("portion")
        self.check_tablet(observations)
        found = self.main.get_by_role("checkbox").evaluate_all("(boxes) => boxes.map(b => b.value)")
        self.assertEqual(set(found), observations)
        if route == "ship":
            self.link("way", ["portion", "sealShip"], "Ein Einwand")
            self.link("vessels", ["portion", "rim"], "Gleich groß")
        self.link("vessels", ["counts", "tracks", "rim"])
        expect(self.main.get_by_role("status")).to_contain_text("zwei")
        self.page.reload()
        expect(self.main.locator("input[value='rim']")).to_be_checked()
        if route == "ship":
            expect(self.main.locator(".board-records li")).to_have_count(1)
            expect(self.main.locator(".board-records")).to_contain_text("Neun im Versuch")
        else:
            expect(self.main.locator(".board-records")).not_to_be_visible()
        self.link("vessels", ["counts", "rim"])
        expect(self.main.get_by_role("status")).to_contain_text("Rand")
        self.link("way", ["counts", "handoff" if route == "ship" else "delivery"])
        self.link("order", ["counts", "orderShip" if route == "ship" else "orderOven"])
        self.activate(self.main.locator(".board-finish"))
        expect(self.main.locator("input[value=quarter]")).to_have_count(0)
        verdict = self.page.context.storage_state()
        outcomes = set()
        for record in ["counts", "way", "order", "both"]:
            for stand in ["sabina", "crew"]:
                with self.subTest(route=route, record=record, stand=stand):
                    self.page.context.close()
                    self.visit(touch=route == "store", snapshot=verdict)
                    self.continue_saved_game()
                    text = self.sign(record, stand)
                    self.assertEqual("Tertius bezeugt" in text, route == "ship" and record in ("way", "both"))
                    self.assertEqual("Primas Aussage" in text, route == "store" and record in ("way", "both"))
                    self.assertEqual("auf der Lohntafel seinen Auftrag besiegelt" in text,
                                     route == "ship" and record in ("order", "both"))
                    self.assertEqual("Dasselbe Zeichen hing am Abholkorb" in text,
                                     route == "store" and record in ("order", "both"))
                    self.page.reload()
                    self.continue_saved_game()
                    self.assertEqual(text, self.main.inner_text())
                    self.assertNotIn(text, outcomes)
                    outcomes.add(text)
        self.assertEqual(len(outcomes), 8)
        self.activate(self.main.locator("[data-action='replay']"))
        self.activate(self.page.locator("[data-action='reset']"))
        expect(self.page.locator("#player-name")).to_be_visible()
        self.page.reload()
        expect(self.page.locator("#player-name")).to_have_value("Livia")

    def test_measurement_remains_a_guess_without_witnesses(self):
        self.visit(touch=True)
        self.begin()
        self.activate(self.main.locator("[data-action=harbor]"))
        self.inspect_harbor(all_spots=False)
        self.set_fill("Linkes", "Unter Rand")
        self.activate(self.main.locator(".activity-pour"))
        self.activate(self.main.locator(".activity-next"))
        self.activate(self.main.locator("[data-route=store]"))
        self.story_path("store", [1, 1, 1])
        self.page.reload()
        self.check_tablet({"counts", "tracks", "portion"})
        self.link("way", ["counts", "portion"], "Die Rechnung geht auf")
        expect(self.main.locator(".board-records")).not_to_be_visible()
        self.activate(self.main.locator(".board-finish"))
        text = self.sign("counts", "crew", "quarter")
        self.assertIn("Gute Rechnung", text)
        self.assertIn("bei jeder Füllung ein Viertel", text)
        self.assertNotIn("Primas Aussage", text)
        self.page.reload()
        self.assertEqual(text, self.main.inner_text())

    def test_missing_evidence_and_counterobservation(self):
        self.visit()
        self.investigate("ship", [1, 1, 1])
        self.check_tablet({"counts", "tracks"})
        self.link("vessels", ["counts", "tracks"])
        expect(self.main.get_by_role("status")).to_contain_text("Messtisch")
        self.activate(self.main.locator(".board-kai"))
        self.activate(self.main.get_by_role("button", name="Der Messtisch im Bild untersuchen"))
        self.activate(self.main.locator(".activity-next"))
        self.link("vessels", ["counts", "rim"])
        expect(self.main.get_by_role("status")).to_contain_text("Rand")
        self.link("way", ["counts", "tracks"])
        self.activate(self.main.locator(".board-finish"))
        available = self.main.locator("input[name='record']:enabled")
        self.assertEqual(available.evaluate_all("(boxes) => boxes.map(b => b.value)"), ["counts"])
        text = self.sign("counts", "crew", "cart")
        for unavailable in ["Primas Eintrag", "Tertius bestätigt", "Der Eintrag unter dem Lohn"]:
            self.assertNotIn(unavailable, text)

    def test_incomplete_store_route_by_keyboard(self):
        self.visit(keyboard=True)
        self.investigate("store", [1, 1, 1])
        self.activate(self.main.locator(".board-finish"))
        text = self.sign("counts", "sabina", "mistake")
        for unavailable in ["Primas Empfangszeichen", "Dama", "Tertius", "Das Zeichen am Brotkorb"]:
            self.assertNotIn(unavailable, text)

    def test_present_evidence_and_switch_routes(self):
        self.visit(touch=True)
        self.begin()
        self.activate(self.main.locator("[data-action=harbor]"))
        self.inspect_harbor(all_spots=True)
        self.activate(self.main.locator(".activity-next"))
        self.activate(self.main.locator("[data-route=ship]"))
        for route, clue, proof, order, echo in [
                ("ship", "sealShip", "handoff", "orderShip", "seinen Platz"),
                ("store", "sherd", "delivery", "orderOven", "Ich lese vor")]:
            with self.subTest(route=route):
                self.activate(self.main.locator(".choice").first)
                self.continue_after_choice()
                self.activate(self.main.locator(".interview summary"))
                self.activate(self.main.locator("[data-clue=counts]"))
                extra = self.main.locator(".joint-choice")
                expect(extra).not_to_be_visible()
                self.activate(self.main.locator(f"[data-clue={clue}]"))
                expect(extra).to_be_visible()
                self.page.reload()
                expect(extra).to_be_visible()
                self.activate(extra)
                self.continue_after_choice()
                self.activate(self.main.locator(".choice").first)
                self.continue_after_choice()
                self.check_tablet({"counts", "tracks", "cord", "rim", clue, proof, order})
                self.link("way", [clue, proof], "Weg ist belegt")
                self.link("order", [proof, order], "Auftrag ist belegt")
                self.page.reload()
                self.activate(self.main.locator(".board-finish"))
                text = self.sign("both", "sabina")
                self.assertIn(echo, text)
                if route == "ship":
                    self.activate(self.main.locator("[data-action=replay]"))
                    self.activate(self.page.locator("[data-action=other-route]"))
                    self.page.reload()
                    self.check_tablet({"counts", "tracks", "cord", "rim"})
                    expect(self.main).to_contain_text("Neun unter dem Dach")

    def test_investigation_without_a_matching_clue(self):
        self.visit(keyboard=True)
        self.begin()
        self.activate(self.main.locator("[data-action=harbor]"))
        self.activate(self.main.locator(".activity-pin").first)
        self.activate(self.main.locator(".activity-next"))
        self.activate(self.main.locator(".activity-next"))
        self.activate(self.main.locator("[data-route=ship]"))
        self.activate(self.main.locator(".choice").last)
        self.continue_after_choice()
        self.activate(self.main.locator(".interview summary"))
        self.activate(self.main.locator("[data-clue=cord]"))
        expect(self.main.locator(".answer")).to_contain_text("Wolle")
        expect(self.main.locator(".joint-choice")).not_to_be_visible()
        expect(self.main.locator("[data-clue]")).to_have_count(2)
        self.check_width()
        # An erroneous saved list of clues or prompts cannot produce unseen
        # testimony, expose another route's interview or unlock a choice.
        self.page.evaluate("""() => {
          const key = 'pytales:modius:ermittlung:v1';
          const raw = JSON.parse(localStorage.getItem(key));
          raw.found.push('sealShip', 'delivery', 'sherd', 'orderOven');
          raw.shown.push('sealShip', 'sherd', 'tracks');
          localStorage.setItem(key, JSON.stringify(raw));
        }""")
        self.page.reload()
        expect(self.main.locator(".joint-choice")).not_to_be_visible()
        expect(self.main.locator("[data-clue]")).to_have_count(2)
        self.check_tablet({"counts", "cord"})

    def test_bad_save_allows_a_fresh_start(self):
        self.visit()
        self.page.evaluate("""() => {
            localStorage.setItem('pytales:modius:ermittlung:v1', '{');
        }""")
        self.page.reload()
        self.begin("Aelia")
        expect(self.main).to_contain_text("Aelia")
        self.page.reload()
        self.continue_saved_game()
        expect(self.main).to_contain_text("Aelia")

    def test_earlier_game_keeps_its_choice_history(self):
        self.visit()
        old_key = "pytales:Der fehlende Modius"
        old_save = '{"view":"scene","history":[{"scene":"start","pick":0},{"scene":"schiff","pick":1}]}'
        self.page.evaluate("([key, value]) => localStorage.setItem(key, value)", [old_key, old_save])
        self.page.reload()
        archive = self.main.locator(".legacy-game")
        self.activate(archive.locator("summary"))
        expect(archive).to_contain_text("Mit Felix auf dem Schiff nachzählen")
        expect(archive).to_contain_text("Mit Damas Einverständnis den Träger suchen")
        self.begin()
        self.activate(self.page.locator("#sources"))
        self.page.go_back()
        expect(self.main).to_contain_text("Tertia")
        self.assertEqual(self.page.evaluate("key => localStorage.getItem(key)", old_key), old_save)
