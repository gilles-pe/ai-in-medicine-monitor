# AI in Medicine Monitor: Umsetzung

Stand: 17. Oktober 2026.

## Auftrag und Ergebnis

Gilles hat die Programmierung und bei Bedarf Subagenten ausdrücklich beauftragt. Dies ersetzt die vorherige Begrenzung auf reine Planung.

Die erste statische Anwendung ist implementiert: drei Messspuren, Datum/Monatsregler, Abspielfunktion, Modellfilter, Quellen- und Detailansicht, Forschungsereignisse, Anwendungsübersicht, Vortragsmodus und gefilterter JSON-Export.

Technische Grundlage sind Browser-ES-Module und CSS ohne Laufzeitpakete, Datenbank oder externe Dienste. Der Build kopiert die Anwendung nach dist/.

## Daten

13 aggregierte historische Ergebnisse aus drei versionierten Originalarbeiten. Die Wissensspur nutzt den vollständigen MedXpertQA-Text-Test; kleinere Stichproben sind ausgeschlossen. Alle Seed-Daten verwenden Publikationsdaten. Pro Spur liegt zunächst eine Ausgabe vor; ein Zeittrend wird daraus nicht abgeleitet.

Quellenprüfung und betrachteter Datenstand sind getrennt. Die Daten aktualisieren sich nicht automatisch und sind noch nicht unabhängig fachlich freigegeben.

## Bestandene Prüfungen

Implementierungs-Commit: 38f3c403a79893a3ba75580db88f9dea3b297afe.

[CI-Prüfung](https://github.com/gilles-pe/ai-in-medicine-monitor/actions/runs/39047376173):

- 12 Node-Tests bestanden.
- Statische Paketierung bestanden.
- 16 Playwright-Prüfungen bestanden, acht jeweils auf Desktop und 390px Mobilbreite.
- Geprüft wurden Startansicht, Quellendialog und Fokus, Datum-/Modellfilter, Ansichtswechsel, Vortragsmodus/Escape, gefilterter JSON-Export und horizontale Überläufe.

Zusätzlich ausgeführt: Syntaxprüfung, 49 Daten-/Logik-Assertions und 13 Integrationsprüfungen im V8-DOM-Shim. Diese ersetzen keine Browserprüfung; die echten Browserprüfungen wurden gesondert in CI ausgeführt.

Der erste CI-Lauf hatte trotz bestandener Tests einen roten Gesamtstatus, weil GitHubs Artefaktspeicherkontingent voll war. Der optionale Berichtupload wurde deshalb auf fehlgeschlagene Prüfungen begrenzt und darf deren Auswertung nicht zusätzlich blockieren. Es wurden keine vorhandenen Artefakte gelöscht und keine Abrechnungs-/Kontoeinstellungen geändert.

Der [korrigierte CI-Lauf](https://github.com/gilles-pe/ai-in-medicine-monitor/actions/runs/39047543934) für Commit fcfdaab246cb305e6eb9deb18e1545455e73e447 ist anschließend vollständig grün abgeschlossen. Der Anwendungscode ist gegenüber dem ersten bestandenen Testlauf unverändert.

## Private Live-Bereitstellung

Am 17. Oktober 2026 ausdrücklich beauftragt und erfolgreich abgeschlossen.

- URL: https://ai-in-medicine-monitor.gillesp.chatgpt.site
- Zugriff: zunächst nur Eigentümer nach Anmeldung.
- Site: appgprj_6ad39d7f6b508191ae06d99968c42699
- Bereitstellung: appgdep_6ad39de047e08191b808ae8f2c6fe7ca
- Gespeicherte Version: appgprj_6ad39d7f6b508191ae06d99968c42699~appgver_802e8700b818819183275f4f0cee30c8
- Veröffentlichter Sites-Quellcommit: 3a35abe347a9917715d393219615e75a222c2875
- Herkunft des Anwendungscodes: GitHub-Commit b4716fa339b9effae017f7b37c8dd86cc91e8a79; alle 26 Textdateien wurden beim Übernehmen anhand ihrer Git-Blob-Hashes geprüft. Die Hosting-Konfiguration kam hinzu.

Das statische Paket wurde lokal erfolgreich gebaut, die Quelle über den Sites-Prozess übertragen und die Bereitstellung mit Status `succeeded` und der oben genannten URL bestätigt. Zugangsdaten sind nicht im Repository gespeichert.

## Verbleibende Grenzen

Die zusätzliche manuelle Vorschau konnte nicht starten: `bwrap: Can't mount proc on /newroot/proc: Operation not permitted`. Dies ist eine Einschränkung der Vorschauumgebung. Es wurde kein Ersatzserver gestartet und keine erfolgreiche visuelle Abnahme behauptet. Die zuvor bestandenen echten Desktop-/Mobil-Interaktionstests bleiben für den unveränderten Anwendungscode gültig. Eine pixelgenaue Abnahme gegen Variante A steht aus.

## Nächste Arbeit

1. Gestaltung manuell gegen Variante A abnehmen, sobald die Vorschau wieder verfügbar ist.
2. Weitere vergleichbare Messstände und klinische Evidenz fachlich kuratieren.
3. Erst nach definiertem Prüf- und Freigabeprozess eine wöchentliche Datenaktualisierung einrichten.

## Pharma-Erweiterung vom 17. Oktober 2026

Die beauftragte Drive-PowerPoint wurde einschließlich relevanter Bildfolien geprüft. Fünf Forschungs-/Kontexteinträge, vier Pharma-Anwendungsansätze und fünf Meilensteine ergänzen den Monitor. Die 13 Benchmark-Messpunkte bleiben unverändert.

[CI für den Anwendungscode](https://github.com/gilles-pe/ai-in-medicine-monitor/actions/runs/39054021747), Commit 4297d7ca170e3a9f83cdbaef399451c414d8dbab: vollständig erfolgreich. 14 Node-Tests, statischer Build und 20 Browserprüfungen auf Desktop und 390px Mobilbreite bestanden. Zusätzliche Abläufe prüfen Themen-/Datumsfilter, Studiendetails, Pharma-Navigation, Studienexport und alle vier Ansichten auf horizontalen Überlauf.

Die manuelle visuelle Abnahme bleibt durch die bereits dokumentierte Vorschau-Berechtigung eingeschränkt. Die Original-PowerPoint wurde nicht verändert. Siehe [Übernahmeprotokoll](pharma-source-review-2026-10-17.md).

## PPT-Hauptgrafik und Header vom 17. Oktober 2026

Nutzerkorrektur umgesetzt: gemeinsame Grafik 1950–2035, vier aus der PPT extrahierte schematische Kurven, sichtbare AlphaFold-Meilensteine, eigene Zukunftsszenarien. Benchmark-Messwerte bleiben getrennt. M-Marke und „Fortschritt mit Quellen“ sind entfernt; die Kopfzeile zeigt „Letztes Update: 17.10.2026“ aus einem gespeicherten Datum.

[CI](https://github.com/gilles-pe/ai-in-medicine-monitor/actions/runs/39056720823) für Commit b03e493aee2c24fe8c680a568cdd13900a423126: erfolgreich, 16 Node-Tests und 22 Desktop-/Mobil-Browserprüfungen sowie statischer Build bestanden.

Die Live-Ansicht wurde zusätzlich über den verbundenen Chrome-Browser tatsächlich angesehen: Desktop und 390×844px, sichtbare AlphaFold-Schaltflächen und Datumszeile, kein horizontaler Seitenüberlauf. Die mobile Grafik öffnet beim ausgewählten Jahr und bleibt bis 1950 verschiebbar. Dies ergänzt die frühere, durch den lokalen Preview-Supervisor begrenzte visuelle Prüfung.

Erfolgreiche private Veröffentlichung: https://ai-in-medicine-monitor.gillesp.chatgpt.site

- Sites-Quellcommit: 170a3884fbe146363db4826cbc73d79f61f2b12d
- Deployment: appgdep_6ad3b9b6e174819183d12a5f92a814db
- Version: appgprj_6ad39d7f6b508191ae06d99968c42699~appgver_f291775800f8819199b1050a318e4096
- [Aktuelle Desktop-Ansicht](design/current-dashboard.png)

Die genaue Abgrenzung von Illustration und Messwerten steht in [Grafikprotokoll](presentation-chart-2026-10-17.md).


## Quellenanker und Begrenzung bis 2030 – 17. Oktober 2026

Die Beschriftung lautet „IQ zur Verdeutlichung“. Die große Grafik enthält 24 belegte Meilensteine an 22 Markern; zwei gleichjährige Paare öffnen eine Auswahl. Alle Marker führen zu Originalquellen. Die Quellen belegen den Meilenstein und dessen Befund, nicht die schematische IQ-Höhe. Unbelegte Zwischenmarker und zukünftige Punktmarker wurden entfernt. Zeithorizont und Bedienelemente enden 2030. Drei anklickbare Vorschaukarten erschließen die unveränderten 13 Benchmark-Messwerte. MIRA wurde als sechster Studien-/Kontexteintrag ergänzt.

[Studien und Hintergrunddaten](studies-and-background.md) dokumentiert Quellen, Befunde, alle Messwerte, schematische Hintergrundpositionen und den wiedergefundenen Ursprung im Gespräch vom 04.08.2026. [TODO](TODO.md) enthält insbesondere gestaltete Hover-Karten je Punkt, Tastatur-/Mobilzugang und weitere Evidenzpflege.

[CI](https://github.com/gilles-pe/ai-in-medicine-monitor/actions/runs/39058316733), Commit c9e5c30db8cb1c664ccc4ef622b19e7821c26330: 18 Node-Tests, Build und 24 Browserprüfungen erfolgreich. Anschließend wurde die Szenariobeschriftung zur Vermeidung einer Überlappung gekürzt und auf Nutzerwunsch „Vorschau wählen und Grafik öffnen“ entfernt (Commits 66d87a86726ebf1a6012e53f3b008f90a7ac8ba7 und 4714a863f9307b4a9e0755e451be2bc7df2bd6b3); 18 Node-Tests und Build erneut erfolgreich. Keine funktionale Änderung nach der Browser-Testserie.

Private Bereitstellung erfolgreich: https://ai-in-medicine-monitor.gillesp.chatgpt.site, Deployment appgdep_6ad3c04f43908191b472e565e36ba970, Quellcommit d9def5c9cd39b06354f2727f0c96536f0899a2b4. Live geprüft: Quellen-Auswahl → MIRA → korrekte Nature-Originalquelle, Vorschau → Messspur, 2030-Grenze und kein horizontaler Seitenüberlauf. Mobil bei 390 × 844: drei bedienbare Vorschauen, aktueller Grafikausschnitt und kein Seitenüberlauf. Desktop-Sichtprüfung einschließlich korrigierter Achsenbeschriftung abgeschlossen; Bildschirmgröße danach zurückgesetzt.

![Live-Stand mit Quellenankern und Vorschauen](design/current-dashboard-2030.png)

## Redaktionelle Gestaltung und frühere Meilensteine - 18. Oktober 2026

Die obere Grafik, ihre Liniengeometrie und die 24 Quellenanker bleiben unverändert. Die übrige Gestaltung wurde näher an Konzept A ausgerichtet: offene Diagrammspuren, größere Typografie, weniger Kartenflächen, flache Quellen- und Modellverweise. Die untere Datumsachse beginnt 2022. Je Spur sind drei eigenständige Publikationsmeilensteine mit Quelle und Grenzen ergänzt; ihre Ereignismarker haben keine Leistungsordinate und werden nicht zu einer vergleichbaren Wachstumskurve verbunden. Die 13 Benchmark-Messwerte sind unverändert.

Wissen: Flan-PaLM/Med-PaLM (2022), ChatGPT/USMLE-Beispielfragen (2023), MedXpertQA (2025). Denken/Assistenz: Ayers' Antwortvergleich (2023), Gohs Vignetten-RCT (2024), AMIE (2025). Selbstständige Abläufe: STAR im präklinischen Tiermodell (2022), MedAgentBench (2025), MIRA (2026). Die frühe Vertrauensbefragung von Nov et al. (2023) ist separat verlinkt. Präferenz, Vertrauen, Diagnostik, Robotik und EHR-Aufgabenerledigung bleiben getrennte Endpunkte.

[CI](https://github.com/gilles-pe/ai-in-medicine-monitor/actions/runs/39093824923), Commit 37ab63ef089d1b34dcc67c902226729d43a487df: erfolgreich. 21 Node-Tests, Build und 26 Browserprüfungen für Desktop und Mobilansicht. Die neue Prüfung deckt die historischen Quellen, Datumsgrenzen, getrennte Evidenztypen, Tastaturbedienung und den Export ab. Keine zusätzliche manuelle Sichtprüfung: der Browser-Connector ist in dieser Sitzung nicht verfügbar; kein alternativer Vorschau-Server wurde gestartet.

Quellen und Hintergrund: [Studienregister](studies-and-background.md). Offene visuelle Abnahme: [TODO](TODO.md). Die Screenshots weiter oben dokumentieren den vorherigen Stand vom 17.10.2026.

Private Bereitstellung am 18.10.2026 erfolgreich bestätigt: https://ai-in-medicine-monitor.gillesp.chatgpt.site. Deployment: `appgdep_6ad43db87b4c8191b9a4199ee409913d`; Sites-Quellcommit: `277e21e9c330eba2d98bbb6fe286d344c3f487e2`. Bestehender Eigentümerzugang bleibt erhalten. Der native Erfolgsstatus bestätigt die Bereitstellung, ersetzt die noch offene manuelle Sichtprüfung jedoch nicht.

## Compact English release - 18 October 2026

The interface is now a single English page. Tabs, application screens and the methodology control have been removed. Three visible chart previews link to the detailed sections below, with return and next-chart links. Copy is shorter; the overview list is labelled Milestones. Evidence dialogs and source context are in English. Presentation provenance is not displayed or included in exported study metadata; historical source provenance remains in the repository documentation.

The upper overview retains its curves, scale and evidence anchors. Lower benchmark comparisons use scaled horizontal score lines and markers. The connected dated milestone timelines remain separate from quantitative performance. Repeated comparable evaluations are still needed for a genuine benchmark time trend. All 13 scores, 24 overview anchors, nine lower milestones and six studies are preserved.

[CI](https://github.com/gilles-pe/ai-in-medicine-monitor/actions/runs/39104045758), commit f0909f8e3dff5e244085d1ca25a607d5ba38a502: successful. 21 data/logic tests, build and 20 browser checks across desktop/mobile. Checks cover the single-page layout, no tabs or presentation references, source dialogs, preview/back/next jumps, line scaling, filters, keyboard access, playback, export and overflow. Two bounded agents translated scientific text and reviewed layout/navigation. No extra manual browser inspection was available in this session.

Private publication succeeded: https://ai-in-medicine-monitor.gillesp.chatgpt.site. Deployment `appgdep_6ad4672d28088191bda581ca9dedf8d5`, source commit `f4d4fee897a0758f84730000735e75b0b31109ad`. Existing owner-only access was preserved.

## Compact monitor redesign - 18 October 2026

Implementation in progress: Changes beside the introduction, personal text in About, removal of the visible author name, verified contact links, compact full-width overview, controls below it, consistent solid/dotted/scenario styles, chart-specific links and image exports. Bluesky handle remains unverified. Lower curves retain explicit scientific axes rather than inventing longitudinal performance from publication snapshots. Existing benchmark comparisons remain available in compact disclosures; milestone rails are preserved. Validation and publication results will be recorded after completion.

Validation completed for code commit 2e627b81df1dd2068abc3b854962b9c9fcef3c7e: [CI run](https://github.com/gilles-pe/ai-in-medicine-monitor/actions/runs/39106232075) succeeded. 27 Node data/logic tests, build and 28 desktop/mobile browser checks passed. The checks cover source-native curves and publication boundaries, the benchmark-specific physician reference, PNG signature, copied-link cutoff restoration, name removal, timeline placement, keyboard source access and overflow. Eight model-curve values plus one human reference are documented in studies-and-background.md. These are not longitudinal progress estimates. No additional manual visual inspection was available in this session.

Private publication succeeded on 18 October 2026: https://ai-in-medicine-monitor.gillesp.chatgpt.site. Deployment `appgdep_6ad46f98c5648191a98f139639fd6e3c`, Sites source commit `123e1bf709612e19ae07c57b216bd80e92fd2516`, saved version `appgprj_6ad39d7f6b508191ae06d99968c42699~appgver_acf2102f63688191b75a56fe0aec818a`. Existing owner-only access was preserved. The native deployment status is succeeded; the lack of an additional manual visual inspection remains as noted above.

## Portable v1.1 integration - 18 October 2026

The uploaded package is now the authoritative policy/data baseline. AGENTS.md, MONITOR_STANDARD.md, DESIGN.md and VALIDATION_REPORT.md were read before implementation and imported. All 41 source records remain unchanged, including their scores, original validation states and legacy payloads. Previous dashboard data is preserved under extensions.legacyDashboard in the same central JSON; former JavaScript data files are compatibility readers.

Lower charts now use calendar x-axes aligned from January 2022 through the reviewed month. Best eligible scores are recalculated separately per benchmark, with same-month clustering, subdued other models and explicit retrospective marks. Knowledge/assistance remain provisional, without an unverified main line. All agent timeline dates are also labelled provisional. Unverified baselines, ceiling and benchmark-availability claims are suppressed without deleting imported fields. The stale imported meta.reviewNote was corrected from auditSummary, with original note and import checksum retained in the change log.

Point cards expose test, score meaning, setup, status/comparability and original source; missing links are marked not yet checked. Desktop hover, pinned tap/click dialogs and keyboard access use the structured store. Lower chart touch targets are at least 44px. Original overview, controls, studies, milestone rails, filters and exports are retained. Multi-benchmark image exports retain separate panels. A portable ZIP export verifies JSON/document hash consistency; build checks reject stale generated contract sections in all four Markdown files.

The managed preview again failed at the environment boundary: bwrap cannot mount /newroot/proc. No replacement preview server was started. Browser CI and any later live inspection are recorded separately below.

The connected-browser inspection also could not start: the browser connector returned UNAVAILABLE (approval session failed; tool not replayed). No signed-in session or successful manual visual inspection was assumed. Automated browser verification is performed by the existing GitHub workflow.

[CI run 39114476922](https://github.com/gilles-pe/ai-in-medicine-monitor/actions/runs/39114476922), code commit `65186007f6b555eca76acf5aa3f9055e717db62d`: succeeded. 45 Node tests, build and 35 desktop/mobile browser checks passed; the desktop-only hover test was intentionally skipped in the mobile project. Browser checks include all 41 observations, separate eligible frontier series, retrospective publication cutoff, five-part cards, missing-source disclosure, hover-to-source reachability, keyboard access, 44px targets and no page overflow at 320px, central JSON/ZIP checksum identity, and both benchmark bands in autonomy PNG exports. Python's independent ZIP reader also verified archive CRCs and central JSON contents. A direct equality check confirmed that all imported track records remain unchanged. No additional manual visual inspection was available, as documented above.

Private publication succeeded on 18 October 2026: https://ai-in-medicine-monitor.gillesp.chatgpt.site. Deployment `appgdep_6ad48e6aa88c8191b2e1bcf8a872a60d`, Sites source commit `fc2143c22b5a414450ef18979e050d7b43ea66ed`, saved version `appgprj_6ad39d7f6b508191ae06d99968c42699~appgver_7761c7cef4908191a0a7d77ae74ddc0c`. Native status: succeeded. Existing owner-only access remains unchanged.

## Bilingual name and navigation - 18 October 2026

Renamed the displayed product, central metadata, policy titles, image branding, selection export and portable package manifest to Digital Health & AI in Medicine. The existing Site identity, URL and owner-only access are retained. Previous title is recorded in meta.previousTitles and the data change log. Scientific track records, numeric values, source URLs and validation states are unchanged.

Added EN/DE language selection with saved preference and shareable lang query parameter. The central JSON carries German UI/evidence translations; original bibliographic titles, model names and raw records are preserved. Switching language translates dynamically rendered charts, cards, hover previews, date/status labels and menus without resetting the current cutoff/model. The compact hamburger navigation includes Feedback, verified LinkedIn/Substack icon links and Substack articles. Bluesky remains visibly inactive pending the profile URL. Feedback composes a user-controlled email draft to the owner; no message is transmitted by the app. Narrow-screen chart headers use separate metric/best-score rows to avoid long German labels colliding.

Local Node/data-contract checks and builds are completed below; browser verification and native publication are recorded separately after completion. No extra manual browser QA is available in this session.

[CI run 39133567108](https://github.com/gilles-pe/ai-in-medicine-monitor/actions/runs/39133567108), code commit `77bff0835af6f98d544f42fb06676efaa35b929c`: succeeded. 49 Node/data-contract tests and 41 desktop/mobile browser checks passed; the desktop hover test is intentionally skipped on mobile. New checks cover German/English round-trip, saved preference, retained cutoff/model, German source cards, menu/social links, Feedback dialog, keyboard/outside-click dismissal, 44px language controls and no overflow at 320px. Existing chart/source/filter/PNG/ZIP checks remain green. The first outside-menu test clicked a heading physically covered by the open menu; its click target was corrected to a genuinely unobstructed region before the successful run. All 41 imported scientific records still match the original package exactly. A separate XML parser accepted the renamed SVG export, including its escaped ampersand.

Private publication succeeded on 18 October 2026: https://ai-in-medicine-monitor.gillesp.chatgpt.site. Deployment `appgdep_6ad4d0062ae08191abe79e83d4af13f4`, Sites source commit `f00af21d17a0b42bf7f49a0f3223cdcfc40b86aa`, saved version `appgprj_6ad39d7f6b508191ae06d99968c42699~appgver_3c4c9a16ab4881918042c82b2c1b552b`. Native deployment status succeeded. Site display metadata was separately updated successfully to Digital Health & AI in Medicine. URL, identity and owner-only access were preserved.


## Evidence and editorial card update - 18 October 2026

Integrated the 24-record missing-metrics audit into the portable JSON, preserving all 41 original numeric values and archival payloads. Corrected source attribution, dates, model labels and training/prompting conditions. There are 35 confirmed complete records, 1 supplier-reported record and 5 under review; 3 of the latter have source-checked numbers but unresolved commercial-model test setup. 28 scores are eligible for separate benchmark-specific frontiers. HealthBench Core and Professional base-model lines now appear alongside the agent-benchmark lines. Qualified MedQA results, the Clinicians product harness, supplier claims and unresolved results do not join a misleading common curve. Four records without established availability/publication dates stay accessible outside the dated plots.

Migrated all 110 detail cards to the central editorial registry: semantic evidence badge, quantitative/comparative key finding, setup/cohort, concrete limitations/validity and single citation footer. Hover, tap and keyboard share the content; active triggers are highlighted. Corrected AMIE final-paper year and final counts. Added TypeScript interfaces and checked-JavaScript card compilation, plus contract checks and EN/DE content. Updated all policy documents and their generated data hash; exports retain the JSON evidence audit.

[CI run 39150134833](https://github.com/gilles-pe/ai-in-medicine-monitor/actions/runs/39150134833), code commit `a929aadccdc6241ed838215333dad78b16fdfc22`: succeeded. TypeScript check, 53 Node/data tests, build and 43 desktop/mobile Chromium checks passed; 1 desktop-only hover test is intentionally skipped on mobile. Browser coverage includes source cards, active highlight, hover-to-source reachability, keyboard/tap, unpublished/unplaced records, AMIE version separation, German decimal formatting, 320px fit, ZIP integrity and chart image export. Initial failures exposed stale point-count assertions, untranslated decimal formatting and a hover/scroll timing issue; these were corrected before the successful run. No additional manual visual browser inspection was available.

Private publication succeeded: https://ai-in-medicine-monitor.gillesp.chatgpt.site. Deployment `appgdep_6ad5036743ac8191b06633238c85cbec`; source commit `3b104658f34fe33e3212e7cefac4ff747e94fac3`; saved version `appgprj_6ad39d7f6b508191ae06d99968c42699~appgver_4cc78cfb49b881919639bded1aebfb56`. Native deployment status: succeeded. Existing owner-only access remains unchanged.


## Compact AI in Medicine - 18 October 2026

Renamed the visible site, hosting metadata, central title, exports and policy headings to AI in Medicine. Preserved the previous name in the central change log. Each of the three lower tracks now renders one compact SVG canvas; clinical and autonomy benchmarks keep independently derived, labeled lines with different marker/line styling and no cross-benchmark connection. Supporting questions, methods, chronology caveats, unplaced records, legacy result lists, milestone descriptions and export controls sit under one initially closed Details disclosure per track. Milestone markers remain directly accessible, with 44px hit areas and spacing adjusted for touch targets; their year labels retain publication chronology. Source data, validation and all 110 canonical cards are unchanged.

[CI run 39162505218](https://github.com/gilles-pe/ai-in-medicine-monitor/actions/runs/39162505218), code commit `d1864de4540d3d3dc04c165204bfe890c65dda84`: succeeded. TypeScript check, 54 Node tests, build and 45 desktop/mobile browser checks passed; the desktop-only hover case is skipped on mobile. New checks assert exactly one plot per track, closed explanations, compact track heights, both benchmark legends in a single autonomy PNG and continued hover/tap/source access. Initial failures exposed a test selector for a now-clustered point and small milestone hit geometry; the selector was adapted to a real visible result and milestone targets were enlarged. Closing a source dialog also dismisses any restored hover preview. Existing 320px, EN/DE, keyboard, cutoff, selection, source and export checks pass. No additional manual visual browser inspection was available.

Private publication succeeded: https://ai-in-medicine-monitor.gillesp.chatgpt.site. Deployment `appgdep_6ad5296157e08191b32ef8a092a8fb44`; Sites source commit `b15ee7188f983598c54c145aef59cfafa69b4fee`; saved version `appgprj_6ad39d7f6b508191ae06d99968c42699~appgver_bc42e5a0bba88191b8de7b9409d76eb0`. Native status: succeeded. Existing owner-only access and URL are preserved.

## Simplified reading view and 2026 MedQA - 18 October 2026

The site is named Digital Health & AI in Medicine in the header, HTML title, footer, portable JSON and native Sites metadata. Presentation and language controls live in the hamburger menu. Removed chart copy/image tools, return arrows and the nested benchmark/review accordions. Each lower track retains one plot, compact milestone links above it, distinct benchmark colors and a Both/single-series selector. Grouped results share one card with a result switcher. Overview markers are smaller.

Milestones owns the timeline controls. Its disclosure and slider DOM persist through date, slider, model, language and viewport updates; the study disclosure also retains its open state. The reading view shows checked observations only; the portable archive preserves all original records and review flags.

Added three primary-source-checked scores from the June 2026 Nature Medicine study (s41591-026-04431-5): GPT-5.2 94.2%, Claude Opus 4.6 90.2%, Gemini 3.1 Pro Preview 97.4%. Their 500-question, search-enabled MedQA subset has its own series and limitations, independent of historical full-MedQA results. Three lower tracks, six series, 44 retained measurements; 31 scores satisfy frontier eligibility.

Validation: typecheck, 54 unit tests, synchronized documentation and production build passed. GitHub CI run 39165316058 passed 27 desktop/mobile browser cases, with one desktop-only hover case skipped on mobile; covers 320px layout, stable disclosure/slider, benchmark switching, cards, navigation, translation, playback and portable ZIP checksums. A subsequent isolated update corrected the Changes link to medical knowledge and passed the production build. The published page was also inspected in the connected browser, including the menu, smaller overview markers and persistent Milestones during slider interaction; viewport screenshot captured. The stale user tab was reloaded.

Final Sites source f67d3e5b5395e0f7bfbdcf5de45a0f2ea6df5bd5; deployment appgdep_6ad532ba5a008191881dc5da05257b88 succeeded, preserving owner-only access. Original unresolved evidence and chronology limitations remain in VALIDATION_REPORT.md and the portable JSON; no incompatible benchmark lines are joined.

## Production interaction repair - 25 October 2026

Baseline: public GitHub redesign 9dd624f5855b7af9bc6cf775fa12b7dea8130094. The older Sites checkout was not used to overwrite the redesign. Independent read-only agents audited the current functionality/data documentation and the production interaction failure.

Root cause: the production build emitted a literal escaped closing script tag for its deferred app loader. The source-root browser tests passed while the published page never initialized its event handlers. The build now keeps the native module entry point. Browser acceptance waits for an explicit initialized state, fails on uncaught page errors, and serves the exact built artifact under the GitHub project subdirectory. The Pages workflow is gated on desktop/touch tests.

Implemented this run: CSS-pixel overview touch hit testing and grouped selection; source-card click/tap/keyboard behavior; full-view accessible exit labels, 44px controls, focus restoration and keyboard containment; initially closed Glossary/all Sources; persistent user-opened source panels; always-visible practical question with its initially open body below; Still pending masthead and requested tagline; executive/founder wording moved into the profile/image area with truthful monogram alt text. Existing design, charts, news and facts are retained.

Added FUNCTIONALITY.md and docs/data-entry-guide.md. AGENTS links current functionality, design/decisions, root TODO and per-run history. The historical docs/TODO is labelled as such. Portable exports include both authoritative JSON stores and the functionality/backlog/design/history documents. News preview documentation consistently says four items. UI repairs do not claim a new scientific evidence review. The owner portrait and missing AMIE content were tracked explicitly during the initial repair.

Verification and deployment results will be appended after the production checks finish; do not infer release completion from this implementation entry.

Repair verification: f926a6ba2576579d52a498163564c55d1397d194 passed typecheck, 68 unit tests, production build and 123 local-path checks. GitHub Pages run 40140215651 passed 35 production browser cases with three intentional device-specific skips; deployment succeeded. Live gillespenning.com initialized successfully and opened a two-result source card. Tests exercise the built project-subdirectory artifact rather than the source root.

Follow-up in the same run: added the previously authorized AMIE previsit feasibility study as a source, study, clinical milestone and shared card, plus the approved 24 October Bluesky story. Final Lancet abstract checked against the authors' Google Research publication record: 114 enrolled, 98 completed both encounters, 33/44 reviewed cases helpful and 25/44 possible approach change; one hallucination and five supervisor clarifications despite zero safety stops. First-preprint timeline date (9 March) is separate from peer-reviewed publication (8 October). No new benchmark score or cross-protocol trend was introduced; 44 existing scores and their 23 October review date remain unchanged. Exact AMIE LinkedIn/new Substack links remain unverified and absent.

An independent agent fixed the older dynamic German takeaway issue while preserving abbreviation markup, model identifiers, scores and date precision. Root TODO distinguishes completed functional repairs from open portrait, legal copy, metadata, measured contrast and Lighthouse work. Final follow-up release checks and deployment are gated by Pages and recorded below when complete.

The owner supplied a square portrait during this run. Replaced the GP monogram with that original JPEG (no visual modification), updated truthful alt text and cache-busted image URLs in the profile/About page, and completed the portrait TODO. Follow-up local typecheck and 74 unit tests passed; production build and 123 project-path checks passed before release.

Follow-up gate 40140809331 correctly blocked deployment: a study-count fixture still expected six studies, and the extra clinical milestone made the phone assistance section 632px tall. Updated the fixture to seven and kept four milestone controls in one compact row; the 620px acceptance limit is retained. Also replaced the masthead’s page-covering spread shadow with a bounded full-width surface so opening the profile menu keeps the page visible. New keyboard, translation and AMIE browser cases passed in that run; full recheck follows.

A read-only interaction audit caught the bounded masthead surface’s new stacking context: set header z-index 50 above the sticky navigation (40), retaining chart overlay (65/70), hover (80), and native dialog layering. This prevents sticky navigation from intercepting the menu control after scrolling.

Owner corrected the masthead during this run: Gilles Penning, retaining the current ink/teal split, and Tracking what AI can do in medicine. Updated the active functionality/design contract, UI acceptance expectation, TODO and German tagline; historical log entries retain the earlier requested copy.

Final acceptance and publication: source 1fa83e9bd5925f4f9dfa7ab75dd22e9f0e221956 passed 75 unit tests, typecheck, static build and 123 project-subdirectory path checks. Validate dashboard 40141452479 passed 39 desktop/touch browser cases with three intentional device-specific skips. Publish GitHub Pages 40141452498 passed its production-artifact browser gate and deployment. Live https://gillespenning.com/ initialized successfully and showed Gilles Penning, Tracking what AI can do in medicine., the owner portrait URL, and the AMIE previsit milestone. Portrait, interaction, disclosure, documentation/export and translation TODOs are complete. Numerical contrast/Lighthouse certification, legal copy, older news metadata and missing verified AMIE cross-post URLs remain open. This documentation-only follow-up records the verified release; it changes no UI code or data.

Final live viewport check found an 8px horizontal overflow on a desktop with a classic scrollbar. The masthead decorative surface now uses a clipped spread shadow on its pseudo-element instead of 100vw geometry. Menu stacking stays unchanged; the page background remains full width without extending layout. Responsive assertions compare scrollWidth to clientWidth, so scrollbar-width overflows can no longer be hidden by innerWidth. This small layout correction receives the same production gate.

The corrected layout passed production acceptance and Pages deployment in run 40142074570 (source d7930a2). Live HTTP CSS matched the built CSS byte-for-byte, but a previously opened browser retained the old unversioned site.css after reload. The build now references a content-fingerprinted stylesheet filename from both the dashboard and news page, retaining site.css for compatibility. Returning visitors receive the current layout without waiting for their previous CSS cache to expire. No measurement or content changes.

## English/German copy audit - 25 October 2026

Corrected the AI capability question (previously incorrectly I) in the interface, German locale and current contracts. Read dashboard/menu, profile/About, news labels and English/German evidence-card prose. Fixed the fragmentary introduction/profile, awkward invitation, missing German bio and seven shared groups of untranslated caveats; clarified existing diagnostic threshold ≥4/5 and AI assistance direction. Corrected the German mistranslation Rubrikwert/Rubrikpunkte to Bewertungspunktzahl/Bewertungspunkte. News category/language now have a visible separator. Legal-page skip links/placeholder language are consistent; the actual privacy policy remains an open task. An independent read-only agent audited card copy.

75 unit tests, typecheck, production build and 123 path checks passed locally. Verified all canonical card setup/limitation/timeline/finding prose has a German translation; benchmark records, source register and scientific-review date are byte-for-byte unchanged after parsing. No scientific revalidation is claimed. The release uses the existing production desktop/touch gate; publication result is authoritative in GitHub Actions for this commit.

## AMIE cross-post follow-up - 25 October 2026

Reused the existing approved AMIE news, study and clinical graph milestone rather than duplicating the same finding or inventing a benchmark score. Verified the original LinkedIn post in the signed-in profile and its direct public detail view (activity 7519789452114874368); added it alongside the verified Bluesky thread. Corrected originalLanguage to en based on the original English post. Substack returned Site Unavailable twice, so its exact AMIE Note URL remains explicitly open; the older boring-AI article is not substituted as a cross-post. Benchmark records, scientific review dates and existing graph finding (33/44 helpful preparation) remain unchanged. Publisher follow-up question saved separately in Social Post Publisher 0.1.2.

Validation: existing unit/type/build/project-path checks run before commit; Pages workflow gates production publication.

## Compact chronological news and common shell - 25 October 2026

Preserved external main e53f446 before editing. Added native two-line fading disclosures for intro and news, compact right-side original thumbnails, same-family news/chart headings, source/language metadata row and shared header/navigation/menu across all five pages. Removed redundant bottom global source/study and milestone indexes while preserving timeline controls and source cards. Added verified historical posts: 20 distinct stories, 15 original-post thumbnails; research coverage limits are explicit in docs/NEWS_COVERAGE.md and data/news.json. Archive has prerendered full text, canonical URL, RSS, ItemList and chronological grouping. No benchmark measurements changed. Local typecheck, 75 unit tests and 153 path checks passed before release; production desktop/touch gate remains mandatory.

Release f884288d2a21e6fd353f96bfbe4fc85152f74681 passed 75 unit tests, typecheck, build, 154 path checks and 41 production desktop/touch browser cases (three intentional device-specific skips). GitHub Pages run 40179347984 deployed successfully. The first gate correctly blocked an obsolete test targeting the removed global milestone index; the test now opens the same original AlphaFold evidence through its retained chart point. External-browser inventory exposed only a separate empty cloud tab, not the user’s external Substack session; no external-session access is claimed and no substitute login was attempted. Complete Substack/X/LinkedIn coverage remains open. Documentation-only follow-up reconciles superseded disclosure defaults and records this result.

## 25 October 2026 — responsive density and privacy

Adjusted intro defaults, compact image/text fades, title casing, inline chart metrics, smaller Glossary and bilingual privacy notice. Removed standalone Milestones bar and per-chart benchmark filters; retained timeline controls in the menu and both separate benchmark series. Underlying study values and scientific review date unchanged. Local verification: 75 unit tests, TypeScript, build and 156 Pages paths passed. Final runtime source 5ec865c657959cc351e4051d61641498c13dce94 passed 45 desktop/touch production cases (3 intentional device-specific skips), 75 unit tests, TypeScript, build, document contracts and 156 Pages path checks. Publish GitHub Pages run 40181288607 built and deployed successfully.

Follow-up in the same run: moved milestone tiles below each lower plot and its context, immediately before the closed Data table disclosure. Styled native data-table triangles like Sources. Question and answer now have no milestone tiles between them. Added a production interaction/order check.

Release check found a keyboard focus edge case after moving the timeline into the menu: controls inside a closed native disclosure were counted as focusable. The menu/chart focus filter now excludes elements that fail checkVisibility(); desktop/touch release tests are being rerun. The previous build was blocked before deployment (41 browser cases passed, 2 focus cases failed).

The next release run passed 44 browser cases and exposed one desktop zoom edge case: a hover evidence card could cover the full-view exit button after the layout moved under the pointer. Hover cards in expanded charts now reserve the title/control row, keeping the exit button reachable. Deployment remained blocked until the release checks passed.

Final verification: desktop preview confirmed question/answer adjacency, inline heading metrics, native closed Data tables, milestone order and an accessible full-view exit while an evidence hover card was open. Live HTTP verified the removed Milestones bar, menu timeline, removed benchmark selectors, Latest News heading and both privacy languages at gillespenning.com. Scientific measurements and review date are unchanged.

25 October 2026 - latest owner correction: benchmark value sits immediately beside its chart title; review date sits small below the hamburger button. Menu uses About Me, icon-only social links including X, and a bottom row with Feedback left and language right. Presentation controls/behavior, menu News link, timeline playback/date/model controls removed. Historical share URL cutoff remains supported. X profile URL is not verified; its icon currently links to the X homepage. This supersedes earlier timeline/presentation/menu requirements. Release checks pending.

Verified menu release: c9eca7e89cd0fb9ac4542781b360257f5c80dbf8 passed 75 unit tests, TypeScript, build, 152 Pages paths and 41 production desktop/touch cases (3 intentional device-specific skips). Pages run 40200622239 built and deployed successfully. Live HTML confirms the compact header/menu, About Me, X icon and removal of presentation/timeline controls. No evidence values or review dates changed. X homepage remains an explicit fallback pending the owner’s exact profile URL.

25 October 2026 - chart windows and image export: all four charts offer All time / 5Y / 2Y / 1Y / 6M controls below their plots; chosen windows survive full-view and resize. Axes show actual units and adapt with padding to the visible observations; zero remains when appropriate. The overview remains illustrative and all-time retains the 1950–2030 scenarios. Full-view charts offer PNG export with repeated low-contrast ai.gillespenning.com credits rasterized inside the plot, retaining title/date/evidence caveats. Image attribution discourages cropping but is not tamper-proof. News filters removed; owner-confirmed X profile installed. Three authorized Substack Notes are retained in data/news.json coverage.requestedNotes pending verifiable original text/date; see docs/NEWS_COVERAGE.md. No study scores or scientific review date changed. Release checks pending.

Time-window release acceptance: the new 44px touch-target row plus margins adds up to 52px to the existing 620px lower-chart budget (672px total). The first release run passed 42 browser cases, including all eight PNG downloads, and failed only the obsolete mobile height budget (637px). Updated this layout budget explicitly; no interaction or data checks removed.

Release verified: e7bf78e3aeda37691d73f5f5789e4db54115d575 passed 76 unit tests, TypeScript, document contracts, build, 156 Pages path checks and 43 production desktop/touch cases (3 intentional skips). All four chart PNG exports passed on both devices. Pages run 40224865196 built and deployed successfully. Live HTTP checked four range-control groups, adaptive Y bounds, the owner-confirmed X profile and removal of news filters. Three Notes remain pending original content/date verification; no invented news entries were published.

## 25 October 2026 - Microsoft MAI-DxO milestone (owner approved)

Added one Science 2026 source and one Clinical Assistance milestone tile with an editorial card for MAI-DxO stepwise diagnostic reasoning (83.2% on 304 NEJM simulated cases; 36.1% physician comparator measured on 56 cases). Evidence date: 22 October 2026 (journal publication). Science article directly returned HTTP 403 during audit; official Microsoft research account and independent reports corroborated score/DOI, so status is reported and comparability different_protocol. No addition to quantitative benchmark curves, other studies or news. Documentation hash refreshed. Tests/build and publishing remain to be verified prior to release.


## 25 October 2026 - Evidence taxonomy, milestone flag and patient-test distinction

Owner requested visible tags, filters, Data table and Glossary explanations, with reusable agent instructions. Created docs/EVIDENCE_TAGGING.md and required it from AGENTS.md, MONITOR_STANDARD.md, DESIGN.md, FUNCTIONALITY.md and docs/data-entry-guide.md. Added meta.evidenceTaxonomy and all 115 card classifications to data/monitor-data.json, without changing any scores, score validation, model dates or evidence review date. Classifications are provisional unless specifically source-reviewed; this taxonomy labeling must not be mistaken for a second independent scientific validation.

Added shared labels to point cards, milestone tiles, cross-linked AMIE news, Data table setting/design columns and Glossary; topic/setting/major-milestone filters affect milestone tiles only, never benchmark curves. Enabled translations via the existing locale system. Microsoft MAI-DxO is a benchmark-based capability milestone with no actual prospective patient testing; AMIE previsit is a supervised prospective single-arm clinical feasibility study with no demonstrated outcome benefit. Both maintain their original denominators and caveats. Included docs/EVIDENCE_TAGGING.md in portable ZIP and static hosting build.

Automated checks: the initial CI exposed a typecheck issue in newly included translation code; fixed NodeList conversion and DOM element narrowing. The next PR CI run passed TypeScript, unit tests and static build; production browser acceptance and final deployment are tracked by GitHub Actions on PR #3. A source-by-source review of remaining provisional classifications is outstanding.

25 October 2026 - editorial correction after merge: Microsoft MAI-DxO classificationStatus is provisional, not reviewed, because the full original Science Methods were not independently accessible. The capability milestone, original simulated-NEJM case setting, source limitations, numerical results and main-line exclusion remain unchanged. Data checksum synchronized; release checks rerun in PR.


## 25 October 2026 - independent historical source audit and editorial admission rules

User requested a research agent to validate historical evidence and an agent-readable protocol requiring **both** reliable primary evidence and meaningful clinical/scientific impact before any new dashboard entry. Implemented docs/MEASUREMENT_INTAKE.md; linked it from AGENTS.md, MONITOR_STANDARD.md, EVIDENCE_TAGGING.md and docs/data-entry-guide.md. Created a source-grouped audit ledger at docs/HISTORICAL_EVIDENCE_AUDIT_2026-10-25.md. Updated method-classification status only for 11 existing cards from six original publications, retaining scores, score validation statuses, benchmark frontiers and chronology. The 2017 Nature skin-CNN original Methods and curated HealthBench Professional category remain unresolved and are not declared reviewed. New audit and intake files are included in the static build and ZIP.

Sources checked: Goh JAMA 2024 (50 doctors solving vignettes; a randomized study but not a real-patient RCT), AMIE Nature 2025 (patient actors), MIRA Nature 2026 (retrospective EHR sandbox), MedAgentBench arXiv v2 (virtual FHIR tasks), Med-PaLM Nature 2023 (Flan-PaLM score attribution), STAR Science Robotics 2022 (phantom stitches vs supervised pigs). This audit does not imply independent outcome replication. No user-unapproved new scientific data points or milestones were added. The remaining research task is scoped and cannot be considered complete merely because a GitHub issue exists.

## 25 October 2026 - Clinician-chat benchmark taxonomy approval
Owner explicitly approved introducing `clinician_chat_benchmark` and applying it to HealthBench Professional. Added an EN/DE description to `data/monitor-data.json` taxonomy; changed the `testSetting` field for 18 existing Professional/claimed Professional cards (10 chart/system records including vendor/missing-source claims, seven related research/historical/physician cards plus one canonical study). All chart scores, comparability, source validation, classification review status, numerical denominators, timestamps, milestone flags and released model proxies unchanged. The general HealthBench Core 2025 (5,000 broader conversations) is NOT assumed to have the same tasks as HealthBench Professional 2026 (525 clinician-authored tasks with red-team enrichment). The offline benchmark must not be treated as a real-patient clinical trial. Updated `AGENTS.md`, `docs/EVIDENCE_TAGGING.md`, `docs/MEASUREMENT_INTAKE.md`, `MONITOR_STANDARD.md`, data-entry instructions, audit decision, automated validation and tests. UI labels / filters / Data Table / Glossary draw their EN and DE text directly from taxonomy. Build/release verification checked in GitHub CI.

## 26 October 2026 - HealthBench Professional: additional models and explicit grader groups

Owner-authorized seven-record intake. Astra 64.7 (raw 68.2; corrected 22 September) and Sol 64.2 (raw 67.2; own 29 September addendum Table 7) remain reported / qualified: neither full OpenAI card explicitly identifies the grader for these runs. No main-line promotion.

Source-checked vendor side observations: Sonnet 5.5 69.2 and Astra Anthropic rerun 70.3 (Sonnet report pp. 137-138), Opus 4.8 56.9 and Mythos 5 66.0 (Fable/Mythos Table 8.1.A p. 253; Figure 8.18.2.A p. 300, grader Opus 4.8). Opus 4.7 51.9 is a separate Sonnet-4.6-grader point (Opus report pp. 228-229), never joined to the other grader. Preserved paper Opus 4.7 47.0, physician reference 43.7 and all Core data. No aggregator source, news or milestone.

Implemented source-checked reported point visibility, exact-grader/protocol side running maxima with dashed purple paths, isolated unknown-grader points, grader/locator tooltips, cards and table columns (raw values separate). Side results cannot change eligible frontier or headline. Warning reuses the existing context row to preserve compact mobile height. Decision and both normative policies updated; sync-monitor-docs executed.

Checks: 89 unit/data/logic tests passed; TypeScript, static build and 167 project-subdirectory path checks passed. New cards/graders plus mobile height tests passed on desktop and touch Chrome (4 targeted tests). Broad local browser run passed desktop interaction/export checks and mobile layout/card checks; interrupted during remaining mobile tests, so full acceptance is delegated to the gated GitHub Pages CI. Desktop/mobile screenshots inspected. Deployment result recorded after CI completes.

Publication verification: commit 1e6af683e740335b50a03b17d9eb56e3a17fb97d passed the complete gated Publish GitHub Pages workflow (run 40296171208), including all production desktop/touch browser tests; build and deploy both succeeded. Live https://gillespenning.com/data/monitor-data.json returned HTTP 200 with review date 2026-10-26 and all seven expected score/grader/status combinations; live renderer includes the separated side-line implementation. ai.gillespenning.com resolves successfully to gillespenning.com.

## 26 October 2026 - PNG footer correction

Synced external main changes through 87593fc before editing. Appended | ai.gillespenning.com to the existing small PNG brand footer, retaining the in-plot credits. Inspected current six-month data and explained why lower padding would flatten slopes and sparse observations cannot justify a rising curve. Initially recorded taller full-view plotting and a sparse-data hint as proposals. Subsequent inspection identified and repaired the window-boundary clipping issue below; no factual data changed. Checks/publication pending.

26 October 2026 - verified short-window clipping repair: the renderer now retains the entering best value when an existing comparable frontier segment crosses the window boundary. It clips the documented step connection at the boundary, adds no observation marker or source record, does not connect separate segments and does not extend a line beyond its final observation. Domain calculation includes this entering value. Example in the current dataset: HealthAgentBench April 42 → July 55 stays visible when the 6M window starts in May. No Y-padding, score or protocol changes. Taller full-view plots remain a proposal.

Release source 62cce1f5275fa000c8e0e963821b59931d018e27 passed 90 unit tests, TypeScript, build, 167 Pages paths and 45 production desktop/touch cases (3 intentional skips), including PNG downloads. GitHub Pages run 40302996229 published the footer URL and clipped-frontier repair. Factual data and evidence-review timestamps remain unchanged.

27 October 2026 - owner request: the full Chronological News archive shows each existing story summary, thumbnail and source links permanently, using plain content instead of details/summary. There is no collapse control in either language; homepage previews retain their compact disclosures. Shared upper social navigation adds a normal Substack profile link (https://substack.com/@medtechsignal) immediately before LinkedIn and Bluesky, independent of Subscribe. News text, original dates and evidence remain unchanged. Checks/publication pending.

Verified archive release a309de99af754ce07365ff187e2f90a6037f4194: 90 unit tests, TypeScript, build, 167 Pages path checks and 45 production desktop/touch cases passed (3 intentional skips). Pages run 40551474621 deployed successfully. Live HTML confirmed permanently visible archive bodies, no news-fold disclosures and upper social order Substack / LinkedIn / Bluesky. Evidence content and review date unchanged.

## 31 October 2026 - diagnosis commentary news

Added owner-approved news item ai-diagnosis-doctor-choice to the shared feed used by the newest-four homepage preview and complete News archive, with English/German copy and verified Substack, LinkedIn and X links. Reused lower-mai-dxo-2026 classification. No scientific scores, frontiers or evidence-review timestamps changed. Corrected existing Substack-star handling to cover Notes as well as articles and made archive metadata assertions independent of the changing newest-four selection. Checks: 90 unit tests, TypeScript, static build and 167 Pages paths passed; both prerendered pages contain the news and cross-post links. Pages CI publication pending.

31 October 2026 - owner follow-up: omit X links from ai.gillespenning.com whenever a verified Substack, LinkedIn or Bluesky alternative exists. Removed X from the diagnosis news item; retain Substack and LinkedIn. This does not remove the published X post.

31 October 2026 - linked the diagnosis commentary in both homepage news and the complete archive to its existing MAI-DxO Clinical Assistance milestone. A deep link scrolls to the specific milestone and opens its canonical evidence card; the existing AMIE news entry gains the same behavior through its linked card ID. EN/DE labels and relative Pages paths are preserved. No study data, benchmark line or evidence-review timestamp changed. Checks: 91 unit tests, TypeScript and static build passed. The local Playwright runner lacked a Chromium binary, so its targeted test could not launch; the managed browser preview confirmed the homepage link opened the exact MAI-DxO detail and returned focus to its milestone on closing. GitHub Pages publication pending.

Publication verification: the first Pages run exposed a test clock set before the MAI-DxO publication date. The test fixture was corrected to 31 October; production code was unchanged. Commit 9053f3d376713e5f92aafa46c13d4be26662e838 passed the Publish GitHub Pages build and deploy jobs (run 41186586463), including desktop and touch browser acceptance. The live News link was opened and confirmed to show the MAI-DxO evidence card at the linked milestone.

31 October 2026 - improved milestone deep-link context: a news link now opens its canonical evidence card inline beside the pulsing, selected milestone instead of covering the chart with a modal. On phones the marker stays above the independently scrollable card. Escape and Close remove the inline card and return focus to its milestone; reduced-motion users get a static halo. Other chart card interactions remain modal. No evidence data or review timestamp changed. Local checks: 91 unit tests, TypeScript and static build passed. The local Playwright runner lacked Chromium; the managed browser preview visually confirmed the desktop arrangement. Pages CI desktop/touch verification and publication follow.

Publication verification: commit 854b6b809061f09d3e63574a553a6bbe008fd384 passed the complete Publish GitHub Pages workflow (run 41191424290), including desktop and touch browser acceptance; both build and deploy succeeded. The separate test workflow (run 41191424342) passed. The live direct link on gillespenning.com was opened and visually confirmed with the highlighted marker, connecting line and adjacent evidence card visible together.

## 2 November 2026 - unpublished HealthAgentBench v2 review

Checked original v1/v2 PDFs, exact Section 4.1 totals, figures and scoring tables; visually reviewed v2 p. 10. Confirmed the old 55% in the versioned v1 leaderboard. Added a separate-version research candidate queue and comparison report; published records, 55% headline and global data/review dates are unchanged. Work is isolated on research/healthagentbench-v2-2026-11-02. No production deployment attempted. Checks: 91 unit tests passed; generated documentation synchronization and git diff whitespace checks passed. Published track data and global metadata were compared against the base commit and remain identical.

## 2 November 2026 - approved HealthAgentBench v2 publication
Owner approved publication after the version comparison. Added four original-PDF-checked v2 observations and complete cards in a separate series; retained v1 values and version-pinned their measurement/card source links. v2 uses explicitly labelled paper revision date, preserving null model-release/evaluation dates and unknown exact CLI versions. No v2 main line or v1 bridge; 57.3% is the best source-checked v2 result only. Added historical-cutoff/no-bridge tests. Local TypeScript/build and 172 path checks passed; managed browser confirmed the four-result selector and source/method/caveat card. Final unit/browser CI and deployment result follow.

Publication verification: release 8eeeef62989e10b60ea4977f5d8f0c13f1030715 passed 92 unit tests, TypeScript, static build, 172 Pages paths and the desktop/touch browser acceptance suite, including v2 no-bridge/source-card coverage. Publish GitHub Pages run 41418901030 completed successfully. The live https://gillespenning.com/?lang=en#chart-autonomy shows 57.3%; its Opus 5.5 card was opened and confirmed to contain 43/75, the v2 PDF link, protocol distinction and publication-date caveat.


9 November 2026 - added the individually approved Substack article Can AI See Death in Your Eyes? to data/news.json, dated 6 November with concise EN/DE summaries and original article preview image. The existing Substack source rule supplies the star automatically on both the homepage and Chronological News. Kept the verified Bluesky cross-post in the same item. No scientific scores, classifications or evidence-review dates changed. Checks: 92 unit tests, static build, 172 Pages paths and whitespace validation passed. Existing star behavior and both generated pages were verified. GitHub Pages publication follows.

9 November 2026 - UI spacing token overhaul (owner request). styles.css :root now defines spacing (4px grid), radius (8/16 + full), type (12/14/16/20/28 + display) and colour-role tokens; all four stylesheets were converted to them (≈1,000 spacing, ≈95 radius, ≈420 font-size and ≈150 colour declarations). A final layer in monitor.css applies inline gap 12, card padding 16/20, tile padding 12, mobile gutter 20, section gap 32/48, 56px menu entries and uniform 20/16px icons; news chip rows wrap instead of stretching. Text colours were mapped to darker-or-equal roles (teal-strong #0e6f6a ≥4.5:1 on all backgrounds), so contrast does not decrease. Lower-chart budget raised 672→720px in tests/ui.spec.js with owner approval. Checks: 92 unit tests, typecheck, build, 172 Pages paths, 49 desktop/touch browser cases passed (3 intentional skips), plus before/after screenshots at 390 and 1280px. No data, sources or review dates changed. Publication pending merge to main.

9 November 2026 - contrast and CI follow-up on the same branch. Small primary-coloured text (masthead "Penning", active time-window button, "View point in chart", menu/contact/feedback hover) now uses --teal-strong; track-coloured text (result links, milestone-pill years, chip/result scores, track index) is mixed 50% with ink. A browser audit of all visible text on home/news/about/impressum/datenschutz at 390 and 1280px found 9 failing text styles before (2.5–3.8:1) and none after; large display headings keep --teal (>=3:1). SVG chart labels were not audited. CI runners pinned to ubuntu-24.04 because ubuntu-latest moved to 26.04, which Playwright 1.58.2 cannot install on; this also blocked main's 9 Nov Pages deploy. Checks: 92 unit tests, typecheck, build, 172 Pages paths, 49 browser cases (3 intentional skips).

9 November 2026 - linked milestone view and chart-frame time controls. renderMonitorChart accepts an optional footer; lower charts pass the range controls, which render inside the framed .monitor-chart. Milestone tiles call the existing linked view (scroll: nearest) instead of the dialog; pulse animation 2s × 4 = 8s; connector 2px horizontal (desktop) / vertical (phone). Browser tests updated for the tile behaviour and now assert the 8-second pulse and the in-frame controls. Checks: 92 unit tests, typecheck, build, 172 Pages paths, 49 desktop/touch browser cases (3 intentional skips).

9 November 2026 - in-chart milestone marker. Lower-chart SVGs expose their axis window and plot box as data attributes; app.js places a pulsing date marker (2s × 4), the floating evidence card and a connector from those values, with a phone layout below the chart. Tile pulse/grid rearrangement removed. Browser tests now assert the in-chart marker, its 8-second pulse, the connector and cleanup on Escape. Checks: 92 unit tests, typecheck, build, 172 Pages paths, 49 desktop/touch browser cases (3 intentional skips).

13 November 2026 - removed the duplicate background watermark from the upper overview. The axis label and explanatory caption remain. The four existing overview tests passed, and rendered markup was checked in All time, 5Y, 2Y, 1Y and 6M. Publication target: GitHub Pages.

13 November 2026 - the upper chart’s 5Y, 2Y, 1Y and 6M windows now rebase each illustrative line at the visible start, use one shared vertical range per window, and clip the entering segment. Line strokes are heavier in the zoom windows. All time retains the historical illustration and scenario. Renderer checks cover all four time windows; browser acceptance covers the 6M view and PNG export. Publication target: GitHub Pages.

13 November 2026 - the three benchmark charts now use tighter Y-axis bounds, a taller plot and stronger frontier strokes in 5Y, 2Y, 1Y and 6M. The axis retains each benchmark’s original units and labels the zoom. All time and thumbnails retain their existing presentation. Source records and the frontier eligibility rules remain as before.


16 November 2026 - domain migration: switched AI monitor metadata, generated RSS links, sitemap and canonical checks to https://ai.gillespenning.com. GitHub Pages custom domain and IONOS A records were configured. DNS propagation, HTTPS certificate and live deployment verification remain pending.


16 November 2026 - replaced the temporary IONOS A records for ai.gillespenning.com with a CNAME to gilles-pe.github.io. The owner confirmed no mail is used on the ai subdomain; IONOS removed its conflicting mail records. Root-domain mail records remain in place. DNS and HTTPS verification pending.

## 17 November 2026 - card-top Open Graph previews, direct link sharing & Latest data points
Added per-item social sharing and card-top preview generation (`lib/share.js`, `scripts/generate-share-pages.mjs`, `scripts/glyph-atlas.json.gz`) integrated into `scripts/build.mjs`, producing `./share/<slug>/index.html`, `og.png` (`1200x630`), and `og.svg` for editorial cards, milestones, approved news stories, curated links, and source references. Per-item Open Graph previews show only the top section of the shared item card (badge, title, tags, `KEY FINDING` / `SUMMARY`) and omit the general site/author banner while root `index.html` preserves `og-image.png`. Added `?card=<id>` / `?point=<id>` deep linking, share/copy buttons (`[data-card-share]`, `.news-share-button`, `.related-share-button`), dynamic `document.head` OG tag sync (`app.js`, `news/news.js`), bilingual labels (`lib/i18n.js`), and specs in `DESIGN.md`, `FUNCTIONALITY.md`, `MONITOR_STANDARD.md`, and `AGENTS.md`. Also added the compact `#latest-data-points` strip (`lib/latest-points.js`, `<!--static:latestpoints-->`) directly below `#interesting-news`, showing up to 4 newest confirmed items up to cutoff. Fixed `app.js` linked-milestone `scrollIntoView` timing across async CSS load (`behavior: 'instant'` + `load` realignment) and eliminated repeated `dictionary()` reconstruction + DOM re-translation churn in `lib/i18n.js` (reducing cold German `?lang=de` interactive mount from ~3.3s to ~430ms). No scientific scores, sources or `meta.lastReviewedAt` / `meta.lastDataChangeAt` timestamps changed. Checks: 97 unit tests, TypeScript (`tsc -p tsconfig.cards.json`), static build with 192 card-top share previews, 957 Pages path checks (`scripts/verify-pages.mjs`), and 53 desktop/touch browser cases passed (3 intentional skips). Published to `origin/main` via commit `f276014`; Publish GitHub Pages run `44045341110` and Validate dashboard run `44045341195` succeeded.

## 17 November 2026 - decluttered Academic Editorial theme, collapsed Overview disclosures, Latest repositioning & site update date
Applied the owner-selected decluttered Academic Editorial design across all stylesheets and HTML entry points (`styles.css`, `monitor.css`, `news/news.css`, `index.html`, `news/index.html`, `scripts/build.mjs`): retained warm ivory paper (`#f7f6f2`) and crisp white chart panels (`#ffffff`), replaced `Inter`/`Newsreader` with self-hosted `Source Sans 3` (`fonts/source-sans-3-latin.woff2`) and upright `Source Serif 4` (`fonts/source-serif-4-latin.woff2`), shifted accents to Prussian Blue (`#1e3a8a` / `#172554`) and Deep Amber (`#8a4b00` / `#78350f`), updated `<meta name="theme-color" content="#1e3a8a">`, and removed side-tab borders, news preview boxes on desktop, nested result borders (`.track-result-link`) and extra double rules under `.latest-point-pill`. Under `AI in Medicine 1950–2030` (`lib/overview.js`, `app.js`), renamed the data-table summary to `Overview`, converted `#overview-milestone-strip` (`Medicine milestones`) into a collapsed-by-default `<details>` disclosure preserving open state across re-renders/scrubbing, renamed `#latest-data-points` to `Latest` (`DE: Aktuell` via `lib/latest-points.js`, `lib/i18n.js`) and placed it directly above `#interesting-news` (`Latest News`). Updated `#editorial-check` via `UPDATED_AT = '2026-11-17'` / `updatedMarkup()` (`lib/site-meta.js`, `lib/site-header.js`, `lib/published-page.js`, `scripts/prerender.mjs`) to display a single timestamp line `Last updated 17 Nov 2026` (`DE: Zuletzt aktualisiert`) across shared pages without advancing `meta.lastReviewedAt` or `meta.lastDataChangeAt` (`2026-11-02`). Updated `DESIGN.md`, `FUNCTIONALITY.md`, root `TODO.md`, `tests/static-page.test.js`, `tests/share.test.js`, and `tests/ui.spec.js`. Checks: 98 unit tests, TypeScript (`tsc -p tsconfig.cards.json`), static build with 192 card-top share previews, 955 Pages paths (`scripts/verify-pages.mjs`), 53 Playwright desktop/touch browser cases (3 intentional mobile hover skips, 0 failures), plus desktop/mobile screenshot visual verification. Deployed to `origin/main` via `cbefb8c` (Pages run `44058925797`) and updated live with single `Last updated` header in `43fc971` (Pages run `44281378026`).

## 18 November 2026 - portfolio back-links to gillespenning.com
Added clean back-links to `https://gillespenning.com/` across the masthead author name (`Gilles Penning` in `.masthead-author` without underline, `--teal` on hover), `#site-menu` (`Portfolio / gillespenning.com ↗` in the main menu row, replacing the redundant `articles on substack` row while Substack stays in `.social-icons`), `.site-footer` (`by Gilles Penning` on `index.html` and `news/index.html`), and `Person` JSON-LD (`url` and `sameAs` in `lib/site-meta.js`). Updated `About Me` in `.author-card-links` to open `https://gillespenning.com/#about` in a new tab (`target="_blank" rel="noopener"`) and removed the obsolete `about/` page (`about/index.html`, `scripts/prerender.mjs`, `scripts/build.mjs`, `sitemap.xml`). Updated `tests/static-page.test.js` and `tests/ui.spec.js`.
Replaced `favicon.svg` with a refined Academic Editorial stethoscope + AI sparkle mark (`#1e3a8a` Prussian Blue tile, `#f7f6f2` stethoscope, `#f59e0b` 4-point star) adapted from the Wimmelbild icon.
Placed the monitor signet in `#section-nav` (before `Overview`), in `.site-footer .footer-brand`, and in exported chart SVGs/PNGs (`lib/chart-export.js`) plus `share/<slug>/` previews (`lib/share.js`, `scripts/generate-share-pages.mjs`).
Fixed `.about-monitor.compact-fold` open/closed alignment in `monitor.css` so the paragraph starts directly beside the `▾` triangle without an empty `44px` beige summary box, and tightened `<420px` `.section-nav` padding so `Workflows` fits cleanly on `390px` phones.
Compactified the `#overview` card (`lib/overview.js`, `lib/i18n.js`, `monitor.css`): shortened caption to `Sources below, IQ scores are illustrative.`, removed redundant `.overview-caption`, removed the hairline between `Overview` and `#overview-milestone-strip`, renamed `Medicine milestones` to `Milestones` at identical size/spacing to `Overview`, and updated `tests/overview.test.js`, `tests/share.test.js`, and `DESIGN.md`.

## 20 November 2026 - browser and shared-link favicon repair

- Affected surface: metadata/branding only, not evidence or benchmark data.
- Issue: the public site referenced only `favicon.svg`; clients that rely on `/favicon.ico`, PNG favicons or an Apple touch icon could show a generic or stale miniature next to links.
- Added `scripts/render-favicons.mjs`, a deterministic no-dependency raster export of the existing approved stethoscope-and-spark mark. The Pages build produces `favicon.ico` (16/32/48), `favicon-16.png`, `favicon-32.png`, `favicon-48.png`, `apple-touch-icon.png` (180), and `icon-192.png`.
- Updated root, news, imprint, privacy and generated per-card pages to advertise ICO/SVG/PNG with versioned favicon URLs; added `site.webmanifest`. Existing 1200x630 Open Graph artwork is unchanged; the home/news image URL has a cache-busting version query.
- Deployment checks assert favicon outputs exist and the home page references them. Browser/platform link-preview caches may still require re-scraping; scientific `lastReviewedAt` remains unchanged.

## 21 November 2026 - Goldsmith discharge-summary review

- Added one Clinical Assistance tile and matching editorial card, `lower-goldsmith-2026`, with primary source `goldsmith-jamanetworkopen-2026`. Publication date is 17 November 2026. Both review and data-change metadata now read 21 November 2026. The German dictionary covers the new copy. Latest uses the classification flag to label study tiles without formal milestone status as studies.
- Primary source: Goldsmith et al., JAMA Network Open 9(11), e2644496 (2026), DOI 10.1001/jamanetworkopen.2026.44496. Checked Methods (Case Selection and Allocation, Outcome Measures, Figure 1) and Results (Study Sample, Primary Noninferiority Analysis, Figure 2, Secondary Outcome Analysis). GPT-4o mini (18 July 2024 release) used a clinician-designed two-stage prompt on retrospective records from five London hospitals (1 September 2022 to 30 September 2023). Eligible summaries had three identifiable sections. Twelve resident physicians were blinded to authorship, though writing style may have provided clues. The EHR cases were allocated to one review arm, with a planned overlap for second reviewers. The authors analyzed the data from July 2025 to February 2026.
- 1,294 unique admissions yielded 1,442 evaluations. The unadjusted sign-off rates were 646/720 (89.7%) vs 485/722 (67.1%). Adjusted rates were 92.2% vs 70.0%, with a +22.2 percentage-point difference (95% CI 19.0 to 27.5), above the −5 percentage-point noninferiority margin. The same Results section reports 366/720 (50.8%) vs 184/722 (25.5%) with zero edits. Secondary Outcome Analysis confirms key omissions in 169/720 (23.5%) vs 287/722 (39.8%), unsupported content in 43/720 (6.0%) vs 50/722 (6.9%), and perfect ratings in all domains in 135/720 (18.8%) vs 59/722 (8.2%). The card highlights omissions on the AI side and the verification burden discussed by Molina (DOI 10.1001/jamanetworkopen.2026.44505).
- Classified as reviewed retrospective clinical evidence, with confirmed source claims and a different protocol. The tile sits outside numerical series and has no formal milestone flag. Raw and adjusted estimates are identified separately.
- Release checks passed locally: document sync, 99 unit tests, TypeScript, static build with 195 share previews, and 1,555 GitHub Pages path checks. The built home page contains the exact Goldsmith anchor. Local Chromium could not launch under the executor's socket restrictions. The GitHub Pages workflow gates deployment on its desktop and touch browser suite.
- GitHub Pages build and deployment succeeded for `b9cffb2` in [run 44919072251](https://github.com/gilles-pe/ai-in-medicine-monitor/actions/runs/44919072251). A headless Chromium fallback passed 53 local browser tests with 3 intentional skips. The built English and German anchors opened their respective cards, including mobile tap and both JAMA sources. The live custom domain serves the expected anchor and byte-identical monitor JSON.

## 21 November 2026 - Share address for opened data points

- Cause of generic link previews on shared data-point links: opening a lower-chart data point wrote `?lang=en#track-milestone-<id>` into the address bar. Crawlers never receive the fragment, so X and other platforms saw the home page and its generic Open Graph image. The per-item `share/<id>/` pages (own title, description and `og.png`) were already built and deployed, but only the card's copy-link button produced that URL.
- An opened data point now replaces the address with `share/<id>/` (new `lib/address.js`; `app.js`, `lib/chart-export.js`). Reloading follows the existing share-page redirect and reopens the card; closing the card returns the address to the app root. Relative links clicked while the share address is shown resolve against the app root. Chart links and the card copy-link button strip the share path. No data, scientific review or `lastReviewedAt` change.
- Checks: 102 unit tests (new `tests/address.test.js` incl. every linked milestone resolving to a share item), TypeScript, static build with 195 share previews, `verify-pages.mjs`, and 53 Playwright tests on desktop and mobile with local Chrome (3 intentional skips). The existing news-chart-link UI test now expects the share address. Live link-preview re-scrape not verified from the executor; platform card caches may keep old previews for already-posted URLs.

## 21 November 2026 - Riemann Hypothesis news

- Added the owner-approved social post to the shared news feed in English and German, grouping the verified LinkedIn and Bluesky posts. The copy describes an announced proof; no benchmark, chart point or scientific-review date was changed. The site update date remains 21 November 2026.

- Verification: 102 unit tests passed; static build and 1,564 Pages path checks passed. Both built pages contain the new entry.

## 21 November 2026 - clearer homepage labels

- Renamed the research and personal-post sections, limited the latest research strip to three items and gave the HealthAgentBench v2 result a task-focused label. Scores, evidence and review dates are unchanged.

## 21 November 2026 - Phone layout: larger overview chart

- Phones (max-width 600px) now render the overview chart in a narrower, taller 600x540 coordinate system (`renderOverview(..., {compact:true})`, class `overview-compact`) instead of shrinking the 1200x380 desktop chart to roughly 90 px height. Plot height on a 360 px phone goes from about 90 px to about 250 px with readable axis text. Desktop output is unchanged. Hover/touch scrubbing reads the plot geometry from `data-vb-width`, `data-plot-left` and `data-plot-width`.
- Card layout on phones: title row visually hidden (still the accessible name), expand button in the card corner next to the range tabs, range tabs above the chart, one-line horizontally scrolling legend, shorter explanatory sentence below the chart, introduction text moved below the card, smaller headline. The default "All time" window and all data, scales and series are unchanged.
- Takeaway sentence shortened to "N documented milestones. IQ is illustrative." with a German rule in `lib/i18n.js`. The previous German dictionary entry for this sentence did not match the English source text and never applied.
- "Overview" and "Milestones" disclosures use the same font, size, marker and row height on all screen sizes.
- Checks: 102 unit tests, TypeScript, build with 196 share previews, `verify-pages.mjs`, Playwright desktop and mobile with local Chrome; two test expectations updated (takeaway wording; mobile curve geometry). Manual screenshots at 320, 360, 390 and 1280 px, German at 320 px, touch scrub at plot midpoint returns 1990. No scientific review or data change; `lastReviewedAt` unchanged.
- Milestone filter bar removed on the owner's request (`filterOptions`, `evidenceAttributes`, `applyEvidenceFilters`, `.evidence-filter-bar` CSS, five German strings, filter assertions in `tests/evidence-classification.test.js`; DESIGN.md, FUNCTIONALITY.md and docs/EVIDENCE_TAGGING.md adjusted, logged in docs/decisions.md). Classification data and card, Data table and Glossary labels are untouched.

## 21 November 2026 - Introduction contact links

- Order of the introduction links is now gillespenning.com (portfolio), Substack, LinkedIn, Bluesky. The portfolio link is new and opens in a new tab like the others. On phones the links use tighter spacing; at 360 px the fourth link wraps to a second line. No data or review change.

## 21 November 2026 - Phone legend below the chart

- On phones the overview legend sits below the chart as a wrapping two-row list, so all four series are visible without sideways scrolling. Desktop is unchanged. No data or review change.

## 21 November 2026 - Phone legend as one scrolling line

- On phones the legend below the overview chart is a single horizontally scrolling row again (right-edge fade), replacing the wrapping two-row list. Desktop unchanged. No data or review change.

## 2026-11-22 — Bilingual Wimmelbild links & SEO basics (UI/publishing only)
- Added bilingual links to `wimmelbild.gillespenning.com` (EN → `https://wimmelbild.gillespenning.com/en/` "AI in Medicine Wimmelbook ↗"; DE → `https://wimmelbild.gillespenning.com/` "KI-Wimmelbild ↗") in `#site-menu` directly below Portfolio (`lib/site-header.js`) and in `.contact-links` (`index.html`), with automatic `data-href-en` / `data-href-de` switching in `lib/i18n.js`.
- Added subtle presentation-layer Wimmelbild scene deep-links (`.card-wimmelbild`, outside `.point-sources` and omitted in compact hover tooltips) via `lib/wimmelbild.js` and `lib/point-card.js` for unambiguously matching study cards: AMIE (`#patient/P01-S02`), MAI-DxO (`#patient/P01-S03`), MIRA (`#all/ALL-KLINIK`), AlphaFold (`#all/MED`), STAR (`#all/OP`), and Ayers (`#all/ALL-KIND`). FAHR-Face has no study card in `data/monitor-data.json` and was not fabricated.
- Closed SEO/visibility gaps without altering study data or editorial design: added `hreflang="en"` and `hreflang="x-default"` (avoiding canonical conflicts with client-side `?lang=de`), `og:locale:alternate` (`de_DE`), `twitter:image:alt`, `meta[name="author"]`, `impressum/index.html` description, linked `WebSite`/`WebPage`/`Person` JSON-LD with `wimmelbild.gillespenning.com` (`lib/site-meta.js`), updated `sitemap.xml` `<lastmod>` to `UPDATED_AT`, and generated `llms.txt` in `scripts/prerender.mjs`.
- Updated `UPDATED_AT` to `2026-11-22`; `data/monitor-data.json`, `meta.lastReviewedAt` (`2026-11-21`), and `meta.lastDataChangeAt` (`2026-11-21`) remain unchanged.
- Added cookieless Umami Cloud analytics (`lib/site-meta.js`, injected via `scripts/prerender.mjs` with `data-domains="gillespenning.com,ai.gillespenning.com,wimmelbild.gillespenning.com"`) and updated EN/DE privacy notices in `datenschutz/index.html`.
- Verified with `node scripts/prerender.mjs`, `npm run build`, `node scripts/verify-pages.mjs`, `node scripts/sync-monitor-docs.mjs --check`, `npm run typecheck`, `npm test` (103/103), and Playwright UI tests (desktop + mobile).


## 1 December 2026 - CellGemma news

Added the approved CellGemma commentary to the shared news feed and updated the site display date. Original links: LinkedIn and Bluesky. Research context: Google DeepMind technical report, Figure 5 and Section M.4. The GitHub Pages workflow builds and publishes the homepage and archive on pushes to main.

## 4 December 2026 - MedGemma 2 milestone

Added bilingual overview evidence anchor and canonical card dated 3 December 2026, linked to Google primary sources. Updated the scope-specific evidence review and data-change metadata, legacy editorial status, x-axis metadata end month, generated data contracts, site header/SEO dates, sitemap and llms.txt. Existing 53 numeric observations and benchmark frontiers unchanged. Local CI execution not available in the connector workflow; repository Pages workflow performs build, data/type checks and production browser acceptance on main.

Release validation: the initial CI run identified two stale test fixtures (125 canonical cards and the 1 December site date). Updated the expected count to 126, updated timestamp assertions to 4 December and added regression coverage for MedGemma 2's reported status, bilingual copy and separation from benchmark curves.

## 11. Dezember 2026 - KI-Fortschritt im News-Archiv

- Bilingualer Kommentar mit [Originalthread auf Bluesky](https://bsky.app/profile/gillespe.bsky.social/post/3n4f4yeg2g22o) und Originalgrafik aus dem zweiten Post. Das Publikationsdatum stammt aus dem Thread.
- Der Beitrag erscheint im News-Archiv. Der Renderer lässt Einträge mit `archiveOnly: true` in der Startseitenvorschau und im RSS-Feed aus.
- Acht News-Tests bestanden. Sie prüfen unter anderem die Platzierung in beiden Sprachfassungen und die vier Vorschauplätze auf der Startseite. Der erste Pages-Lauf hat eine fest hinterlegte Datumserwartung in `tests/share.test.js` gemeldet. Die Datumserwartung und das statische Markup verwenden jetzt den 11. Dezember 2026.
- Die Live-Prüfung zeigte, dass zwischengespeicherte Browserdaten den neuen Eintrag beim Wechsel in die deutsche Sprachfassung verdrängen konnten. Der veröffentlichte Build verwendet jetzt versionsgebundene URLs für das Archivmodul und seine Daten.

### Ergänzung am 11. Dezember 2026

- Gilles hat die Startseitenvorschau ebenfalls freigegeben. Der gemeinsame Eintrag erscheint nach Datum zuerst auf der Startseite und im Archiv. Beide Seiten laden im veröffentlichten Build dieselbe versionierte News-Datei.

## 11 December 2026 - Autonomous Task Horizon prototype (`gilles-pe/agent-board#10`)

- Built an interactive bilingual (EN/DE) **Autonomous Task Horizon** companion section (`#chart-autonomy-horizon`) paired directly beneath `#chart-autonomy` (preserving existing clinical success-rate series, 17 observations, `57.3%` headline, `data/monitor-data.json` SHA-256 contract, and `<720px` card height budget on `#chart-autonomy`).
- Strictly separates human expert reference task duration (log scale `1 s` – `1 wk`), success threshold (`50%` vs `80%`, plus `50% & 80%`), and unstandardized AI execution time (`Not reported`).
- Separates verified primary datasets without bridging incompatible protocols (`data/task-horizons.json`, 52 records): METR Time Horizon v1.0 pre-2023 anchors (`gpt2`..`gpt-3.5-turbo-instruct`), METR Time Horizon v1.1 (`benchmark_results_1_1.yaml`, 23 models 2023–Apr 2026 with `50%` & `80%` + 95% CIs and `>16 h` saturation warning), METR Q4 2026 Combined `TH1.1 + TH2` (15 models up to GPT-6 Astra `40.3 h` @50% with explicit `80% = not reported`), and METR Q4 2026 `TH2 (Verifiable)` (11 models showing `50%` vs `80%`, e.g., GPT-6 Astra `27.1 h` vs `5.4 h`).
- Includes explicit scope guardrails (*General AI / software-oriented benchmark — not clinical validation*; medical workflows lack an empirical human-duration benchmark; *50% success on long tasks ≠ 100% reliability on short tasks*; GPT-5.6 Sol reward-hacking note) and a collapsed-by-default **AECI Scenario Explorer** (`186–300`, fixed `50%` threshold, `H(A) = 1 week × 2^((A − 186)/5)`, Anthropic WP 2026-04 caveats).

