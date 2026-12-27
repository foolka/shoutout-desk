# Changelog

## 0.10.8 - 2026-12-27

- По умолчанию OBS открывает клип напрямую. Если до начала показа возникает ошибка, локальный сервер Desk пробует передать то же видео только текущему источнику OBS.
- Закройте программу через «Выход» в трее и установите обновление поверх прежней версии. Уже настроенный отдельный источник клипов OBS (1280 × 720) менять не нужно.
- Перед показом Desk проверяет доступность видео коротким запросом первых байтов. Клип не сохраняется на диск и не перекодируется. Если сам Desk не может получить видео по сети, резервный способ не поможет.
- Очередь сохраняется. Как и раньше, сообщение о запуске приходит в чат только после начала показа. Плеер не запускает уже начавшийся клип заново.
- В диагностике видны причина ошибки, проверенный домен CDN, путь воспроизведения (прямой или через локальный сервер) и код HTTP, если сервер ответил. URL и ключи в отчёт не попадают. Отправка только вручную через «Настройки → Диагностика».
- В настройках «Бейджики» есть справочник команд и список «Разрешённые ники» для модераторов.

## 0.10.7 - 2026-12-26

- Если клип не запускается, плеер сам обновит ссылку на видео и попробует более низкое качество (720p или 480p, если доступны). Повторные попытки возможны только до начала показа и помогают не во всех случаях.
- Закройте программу через «Выход» в трее и установите обновление поверх прежней версии.
- При случайном выборе плеер попробует запасной ролик, если есть другой подходящий клип. Клип по точному названию или месту в топе не подменяется. Если показ уже начался, плеер не запускает видео заново.
- Сообщения об ошибках стали подробнее. В отчёте видны причина сбоя, качество видео и число попыток. Отправка только вручную через «Настройки → Диагностика», без ссылок и переписки. В событиях клипа идентификаторы ролика и ника обезличены.
- Для клипов нужен отдельный источник OBS 1280×720. В настройках «Бейджики» есть справочник команд и список разрешённых ников модераторов.

## 0.10.6 - 2026-12-22

- В настройках выберите последнюю категорию рейдера или известные категории за эфир. Список может быть неполным. По умолчанию сообщения выключены.
- Если до ближайшей сотни не хватает от 1 до 9 фолловеров, можно дописать их число и остаток к сообщению о категориях. Отдельного сообщения не будет.
- В редакторе бейджиков сортируйте стримеров по дате добавления или нику. Наведите курсор на ник, чтобы увидеть дату.
- При подключении через Streamer.bot обновите связку. При прямом входе в Twitch этого не требуется.

## 0.10.5 - 2026-12-20

- Turn on "Raid category in chat" to share the raider's last category. When only 1 to 9 followers are missing from the next hundred, the message also includes the current count and the gap. Works independently of automatic shoutouts. Streamer.bot users need to update the bridge.

## 0.10.4 - 2026-12-19

- Sort streamers in the badge editor by date added (newest or oldest first) or nickname. Hover over a nickname to see when it was added.

## 0.10.3 - 2026-12-17 (local)

- Fixed custom HTML/CSS badges going blank in OBS on consecutive appearances. Existing designs and source URLs need no changes.
- Late avatar downloads no longer affect a newer badge.

## 0.10.2 - 2026-12-17 (local)

- Random clips now remember the last five different clips for each streamer across restarts. Other streamers no longer push them out of the list.
- When recent clips would repeat, the all-time top ten is checked first. Exact title and rank requests are unchanged. No setup is needed.

## 0.10.1 - 2026-12-07 (local)

- Clips can now skip unwanted words in their titles. Open Badges → Clips in OBS to edit the list; “стрик” and “серия” are included by default. Clear the list to turn filtering off.
- Matching ignores letter case and includes parts of words. The filter applies to tests, raids, commands and exact clip requests, including clips waiting to play. Existing styles, history and OBS links are preserved.
- Update DOMPurify, WebSocket and build dependencies with security fixes.

## 0.10.0 - 2026-11-28 (local)

- Add an explicitly migrated shared local profile for desktop and OBS: one authoritative database supplies people, history and badge/clip styles. Preserve both originals, OAuth and separate OBS source URLs. Never merge obsolete secondary history over the selected source.
- Serialize automatic processing across the two products and protect shared queues from a standby instance. Preserve cooldowns when ownership changes and include Twitch-confirmed events in desktop history.
- Add save/discard/continue confirmation, persistent save actions and focused validation for badge and clip editors. Native desktop close/quit waits for the decision; stale editors cannot overwrite newer settings.

## 0.9.9 - 2026-11-28 (local)

- Extend default clip selection to 60 days for commands, tests and automatic raid clips; preserve exact modifier periods, all-time fallback and repeat protection.
- Send explicit dates to both connections, including existing Streamer.bot bridges. Update bridge fallback, command reference and regression tests.
- Ranking remains based on views. Helix does not provide clip likes; the website reaction query rejects anonymous access. No unsupported ranking or extra authentication is introduced.

## 0.9.8 - 2026-11-28 (local)

- Double clip title text size and reserve space for its two-line white bubble in the OBS source and editor preview. Keep the title centered on the bottom video edge without clipping, including compact sources.

## 0.9.7 - 2026-11-28 (local)

- Add authorized `!srs -stop` without a nickname; stop only the active clip immediately while preserving badges and queued clips.
- Avoid the last five clips for random selection, reserve queued choices and persist started history per broadcaster. Small pools reuse the least recent clip; exact rank/title requests remain exact.
- Add full-title selection with `!srs @nickname [Full clip title]`, case/space tolerance, complete-catalog lookup and a specific no-match reply.
- Add a compact white title bubble straddling the bottom-left video edge and extend the command reference, preview and regression tests. Keep source URLs, profile and saved styles.

## 0.9.6 - 2026-11-28 (local)

- Replace the Twitch iframe with native video, autoplay with sound, no player controls, landscape media validation and the existing frame/neon name. Public playback metadata is requested anonymously; unavailable media fails without credential forwarding or access-control bypass.
- Confirm playback in chat only after the owning OBS source reports video playing. Release failed/finished playback, preserve both source URLs, queues, version recovery and one audio owner.
- Add `-all`, `-topN` and `-topN-days` command modifiers. Rank by total views; paginate large catalogs by date instead of silently stopping at Twitch's result cap. Preserve default random top-ten behavior, mentions, permissions and invisible-suffix handling.
- Preserve saved styles and profiles. Streamer.bot users must re-run bridge setup. Add public resolver, pagination, playback lifecycle, reconnect and live-video checks.

## 0.9.5 - 2026-11-27 (local)

- Accept clip commands with the invisible U+034F suffix appended to repeated chat messages. A captured command with two spaces and this marker previously became three arguments and was silently ignored.
- Trim only the trailing marker and whitespace; keep visible extra arguments, login validation, permissions, message-ID deduplication and the five-second cooldown unchanged.
- Add captured-message regression tests for mentions, bare logins, custom commands and Streamer.bot payloads. Verify first-command clip delivery and one notice after an actual source-page reload with the invisible suffix.
- Preserve profiles, source URLs, both-source recovery and the 80 px streamer name.

## 0.9.4 - 2026-11-27 (local)

- Start queued clips only when a current source polls. A remembered browser page that was closed or reloaded can no longer take the first clip from its replacement.
- Keep FIFO order, one playback owner and one chat notice per clip; browser previews do not take clips from a connected OBS source.
- Double the base neon streamer-name size from 40 to 80 px, with room above the player and automatic fitting for long names. Keep the source at 1280 x 720.
- Preserve profiles, source URLs and both-source recovery. Add a real browser reload regression test using one command and no live Twitch requests.

## 0.9.3 - 2026-11-27 (local)

- Post one chat notice when a clip is dispatched to its owning, current OBS source. Waiting clips, previews, stale sources and repeated polls do not announce playback; failed messages are not retried.
- Add a large neon streamer name above the video, outside the official Twitch iframe so autoplay remains unobstructed. Preserve the 1280 x 720 source and 16:9 video.
- Keep the official Twitch clip player and its standard auto-hiding controls. The delivery notice does not claim confirmed playback, which the clip iframe API does not expose.
- Preserve both source URLs, recovery, profiles, themes and people. Streamer.bot users should re-run bridge setup for the new chat notice.

## 0.9.2 - 2026-11-25 (local)

- Split the existing badge URL (560 x 560) and a new clip URL (1280 x 720) into independent OBS sources and queues. Position and scale sources in OBS; remove the shared scene position/size controls without deleting saved themes or legacy layout data.
- Protect both sources with independent heartbeats, version reloads and bounded recovery. The existing OBS WebSocket connection checks each URL separately.
- Show only the clip for manual clip tests and the configured clip command. Missing clips no longer substitute a badge; command notices stay in chat, test notices stay in the app. Raid badges and separate badge tests are unchanged.
- Draw the configurable clip frame outside the player instead of over it. The previous overlay layer triggered Twitch's style-visibility check and prevented autoplay despite autoplay=true and muted=false.
- Add a browser visibility regression check and an opt-in, unauthenticated live Twitch playback check that verifies advancing video, unmuted audio and decoded audio packets without interaction.

## 0.9.1 - 2026-11-25 (local)

- Keep sticker raid details on the lower colored body, clear of the angled nickname. Preserve existing palettes and custom HTML/CSS.
- Add whole-badge scaling from 10 to 180 percent and adjustable clip corner radius, border width and color; the default frame is mint. Existing source URLs, positions and badge sizes are retained.
- Add a clip-test button per streamer in the app and badge editor. Tests use the same clip selection as the chat command without posting chat messages or changing shoutout history/cooldowns.

## 0.9.0 - 2026-11-25 (local)

- Keep the existing OBS source URL, now with a 1920 x 1080 canvas for badges and clips. Set the existing browser source to Full HD once; badge size and position remain independent from clip size and position.
- Add a vertical light-mint gradient badge with an animated avatar ring. Built-in badges show category and viewer count for incoming raids, including raiders outside the saved list.
- Add optional `{{game}}` and `{{viewers}}` custom-template variables without rewriting existing HTML/CSS, descriptions or palettes.
- Add configurable `!srs login` for the broadcaster and an initially empty allowlist. Randomly select one of the ten most-viewed clips from the last 30 days, falling back to the all-time top ten. Automatic clips on raid are off by default.
- Use the ordinary Twitch clip embed, not its portrait social edit. Twitch's public clip metadata does not expose source aspect ratio; original portrait broadcasts cannot be reliably filtered through Get Clips. Clips use a 16:9 player, minimum 534 x 300. Playback ends after the API duration plus a short load allowance; Twitch's clip iframe has no interactive playback API.
- Request optional chat-write permission on the next sign-in for no-clips replies; old authorization continues working for shoutouts. Re-run Streamer.bot setup to update its local bridge when using that connection mode.
- Preserve profiles and stable source tokens, add scene settings to import/export without overwriting destination settings. No publication in this local build.

## 0.8.1 - 2026-11-11

- Check the expected database before starting automation. When existing data is missing or multiple profiles are found, show their paths and people/history counts instead of silently opening an empty list.
- Recover a selected SQLite backup only into a missing database, with explicit confirmation. Keep existing databases and journals untouched. Installed and portable profiles remain separate.
- Export/import includes channel badge designs and personal descriptions. Existing badge settings take precedence when merging. Older exports still work.

## 0.8.0 - 2026-11-08

- Add a seventh badge mode: custom HTML/CSS with a live preview, variable reference, starter template and copyable AI brief.
- Support common and per-streamer templates, inline style blocks and optional empty-field hiding. Keep all six preset designs and their palettes.
- Isolate templates in a sandbox without scripts or same-origin access, sanitize HTML with DOMPurify and block external resources. Fetch only the validated Twitch avatar in the trusted renderer and pass it as an embedded image.
- Include renderer and sanitizer changes in the OBS source build hash. Reload an already-open outdated source before displaying queued custom badges.
- Preserve profiles, descriptions, source URLs, history, cooldowns and authorization. No database migration or profile replacement.
- Test template persistence, legacy data, eight editor widths, avatars, hostile input, single-block HTML/CSS and stale-source recovery.

## 0.7.1 - 2026-11-03

- Add --start-window to explicitly open the normal window from Launch Desk OBS, overriding the saved tray preference for this launch only.
- Keep --start-tray launches hidden, including repeated launch requests; no change to saved preferences, people or history.

## 0.7.0 - 2026-11-03

- Give incoming raids priority over queued chat shoutouts, including when the guest message arrives first. Recheck priority before direct Twitch delivery.
- Allow a new raid to bypass the app's personal timeout. Keep Twitch's two-minute channel gap and sixty-minute target cooldown, including observed cooldown timestamps and after a local timeout reset.
- Keep a raid waiting for Twitch for up to two hours instead of dropping it after three rate-limit responses or thirty minutes. A new confirmed shoutout can satisfy that raid without a duplicate.
- Add Terminal, Ticket and Portrait alongside Air, Pass and Sticker, each with its own editable palette.
- Add badge width, background/shadow opacity, shadow blur/offset, border style, avatar shape/outline, text weights, captions, label switches and stamp X/Y/opacity controls.
- Preserve existing people, history, descriptions, palettes, source URLs, authorization and installation identity. New style defaults are applied on read without rewriting old settings; no database schema migration.
- Verify legacy profiles, queue races, long names, all six themes, mobile editors and stale OBS-page reloads using isolated data.

## 0.6.2

- Added an explicit Windows taskbar pin button and live status in the standalone app settings, in RU/UK/EN. Windows asks for confirmation; unsupported systems show manual instructions.
- Kept installer identity, executable path and shortcut icon stable across updates. A shortcut belonging to another app copy is never silently redirected.
- Added isolated pinning tests for consent cancellation, duplicate clicks, shortcuts and trusted renderer access. OBS plugins and profiles are unchanged.

## 0.6.1 - 2026-10-19

- Preserve the rolling refresh budget across brief recoveries: a flapping source still cannot be refreshed more than once per minute or three times per five minutes.
- Keep all 0.6.0 features: one-button local OBS setup, source health, stable URL, automatic reconnection, current-build checks and queued fresh badges. Saved data and the OBS plugin are unchanged.

## 0.6.0 - 2026-10-19

- Add one-button local OBS protection to the standalone app. Detect existing OBS settings; keep the password encrypted on this Windows account. Disabled OBS control can be configured after closing OBS, with a protected backup.
- Monitor badge source heartbeats and asset versions. Reconnect after temporary failures and reload outdated overlay code while keeping the same source URL.
- Recover only an active browser source whose URL still exactly matches this app. Wait 20 seconds without a heartbeat; limit refreshes to once per minute and three per five minutes. Never switch scenes, start/stop streaming or recording, or refresh a different URL.
- Show source and protection status, a copyable source URL and the 560 x 560 dimensions in Settings. Optional manual connection settings remain available.
- Keep new badges queued until a current viewer connects. Discard badges older than two minutes instead of replaying stale alerts. Already-started badges are not restarted from the beginning; restarting the app does not resend Twitch shoutouts.
- Allow protection setup while OBS is closed and reset the retry budget after a healthy connection returns. A disabled protection closes its control connection.
- Preserve people, history, cooldowns, badge descriptions, themes and source token. No database migration. This release does not change the OBS plugin.

## 0.5.0 - 2026-10-15

- Add local OBS shoutout badges with a centered avatar, a one-line nickname and an optional personal description.
- Include three designs (Air, Pass and Sticker), each with an independent editable color palette and common or per-streamer themes.
- Add global/per-streamer display switches, a test button for each person, a copyable persistent source URL and the default 560 x 560 source size.
- Customize padding, border, corners, gradients, fonts, text sizes, avatar size, spacing and display duration.
- Choose entrance and exit animations independently from ten effects each, with reduced-motion support.
- Add a floating textured stamp with editable text, color, corner, angle and size; the stamp never moves the badge content.
- Fit long nicknames on one line, enlarge and wrap descriptions, and keep all three layouts within smaller OBS sources.
- Refine Sticker overlap and stamp placement and remove its redundant Twitch address label.
- Show only fresh, confirmed shoutouts for people in the list; coalesce duplicate confirmations. Tests do not send Twitch shoutouts or change history/cooldowns.
- Keep badge settings and the source token in the existing local profile, without a database migration. Older editor saves preserve omitted design/color fields.

## 0.4.2 - 2026-10-06

- Optional diagnostic reports: last hour, 24 hours or 7 days, sent only after confirmation.
- Private owner-only reports on fermionaplay.win, with 30-day retention and a copyable reference.
- Allowlisted connection/queue events, per-report pseudonyms, no OAuth tokens, chat text or people database.
- Bounded local diagnostic logs. Existing profiles, history, cooldowns and authorization are preserved.

## 0.4.1 - 2026-09-30

- Recover automatically from temporary network, rate-limit and Twitch server errors without requesting login.
- Persist rotated single-use tokens before validation and serialize concurrent refreshes.
- Distinguish saved identity from verified authorization; show sign-in actions only when needed.
- Add a persistent sign-in banner and a Windows notification for confirmed invalid authorization.
- Keep people, history, cooldowns and the existing database schema unchanged.

## 0.4.0 - 2026-09-30

- Optional incoming-raid shoutouts after at least 20 seconds, including raiders outside the saved list.
- Observed Twitch shoutouts from other bots cancel queued duplicates; personal cooldowns and Twitch limits still apply.
- Automatic, non-blocking update checks with a visible release banner. No automatic downloads or installation.
- Import and migrate the earliest local SQLite databases, preserving people, history and cooldowns.
- Prominent English, Ukrainian and Russian legacy-import instructions; refreshed localized screenshots.
- Database schema 3: version backups are created before migration. Use a backup when downgrading.

## 0.3.0 - 2026-09-28

- First standalone public repository and per-user Windows EXE installer.
- Add ZIP distribution, optional fully portable profile and manual update checks.
- Add protected pending-login recovery and a bundled Public Client ID for broadcaster sign-in.
- Remove moderator mode and its extra OAuth permission; preserve old channel records on disk.
- Add opt-in cooldown reset after more than 60 minutes closed, plus a confirmed manual reset.
- Add token-free JSON export and merge import from desktop/OBS JSON or SQLite.
- Enable automation on startup without resetting cooldowns; imports pause the current run.
- Add English/Ukrainian UI labels and detailed README files in three languages with screenshots.
- Keep the existing Windows profile path and create consistent backups before upgrades/imports.

## 0.2.2

Previous desktop version: local lists, history, direct Twitch and Streamer.bot integration.
