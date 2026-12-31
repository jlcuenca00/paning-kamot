# Paningkamot — decision log

## 2026-12-30 — first standalone prototype

- Standalone album, separate from the portfolio. User authorized sequencing.
- Photo-only body. The sole visible title is PANINGKAMOT on the opening cover.
- Reference composition retained: charcoal framing, monochrome photograph, tall muted-gold title overlapping the photograph. Title is live SVG text in a separate animated layer, never baked into the photo.
- Title enters through opacity, translation and scale; on scrolling it exits independently while the photograph lingers.
- Vertical native scrolling, with one short sticky cover passage. No wheel interception, forced slide snapping or timed advances.
- Generous negative space, varying image sizes and asymmetric placement. Full source frames preserved; no crops, added grain or image distortion.
- Sequence: cover → sharpening → preparing food → fish handling → fish-market exchange → coin counting → exchange with children nearby → vendor hands → shoulder strap → memorial lettering → weaving. This is an editorial proposal, not an assertion of the artist's meaning.
- Loading screen has no visible words: a fine gold progress line tracks the cover and first two photographs. Fonts are awaited too. Eight-second maximum gate prevents indefinite lockout; later images load ahead using native lazy loading. No artificial minimum delay.
- Local font and responsive WebP derivatives; no third-party requests or analytics. Originals remain unchanged in saved files.
- Icon-only fullscreen viewer supports Escape, keyboard previous/next, and focus management through a native dialog. Descriptive alt text and accessible names are available without visible captions.
- Reduced-motion preference removes animation. JavaScript-disabled fallback displays the complete photographic sequence.
- First preview is owner-private for review. Public access has not been requested.

## Validation

- Desktop cover inspected at 1363 × 936; no horizontal overflow.
- Narrow layout inspected in a 390 × 844 browser frame; no horizontal overflow.
- Cover plus all ten gallery photographs and all 33 responsive image assets verified.
- Fullscreen opening, next-photo control, Escape dismissal and focus return verified.
- JavaScript syntax checked with node --check. No application console errors observed; extension-only browser messages excluded.
- Reduced-motion and no-JavaScript paths implemented; not separately exercised in this browser session.


## 2026-12-30 — revision 2: white gallery and layered cover

- User corrected background to white. Applied pure white to album, loading screen and full-screen viewer.
- User clarified reference layering: title must pass behind the subject's head and over the window bars.
- Cover title uses a full-image-coordinate SVG mask traced around the head; only the title is masked, preserving original photographic pixels. The animated text moves inside a stationary mask, keeping occlusion aligned during motion and on mobile. No generated replacements of the photograph.
- Stronger opening: photographic aperture opens, then title pushes into its final plane; scrolling contracts the cover within white space while the title moves and fades independently.
- Gallery reveals combine directional movement with an opening image aperture. Final resting state shows every complete frame. Wide images now span 94vw on desktop.
- Native scrolling, no visible captions and reduced-motion behavior retained.

Validation: white background and head occlusion inspected on desktop and in a 390 × 844 browser frame. No horizontal overflow. Scroll exit checked with mask stationary against the subject. JavaScript syntax check passed.

## 2026-12-30 — title legibility correction

- User noted head occlusion removed too much of the word. Revised resting typography to PA on the left and NINGKAMOT in the dark field to the right.
- Deliberate gap spans the subject's head, retaining photographic depth while making all letters readable. Full accessible title remains Paningkamot.

- Follow-up clarification: avoid an entirely clean separation around the head. Extended PA and moved NINGKAMOT left so only the edges of the A and first N tuck behind the silhouette. Most of both letters remains readable; the mask continues to provide real overlap during motion.

## 2026-12-30 — horizontal photobook and explicit title lettering

- User chose a mix of horizontal gallery and composed photobook spreads.
- Seven desktop spreads: sharpening + food preparation; fish handling; market exchange + counting; exchange with children; vendor hands + carrying; memorial painting; weaving.
- Native vertical scroll controls a sticky horizontal rail; no wheel/touch interception, no automatic slide advance. Scroll distance equals horizontal travel.
- Mobile and reduced-motion layouts use flowing vertical spreads. Landscape and portrait originals remain complete.
- Keyboard focus scrolls the matching spread into view; fullscreen viewer retained. Next spread images are explicitly loaded ahead.
- Title is positioned letter by letter to protect the narrow I and both Ns from disappearing. Title alternates depth through masks of head, first bar and third bar; middle bar remains behind the lettering.
- Masks use original photograph coordinates and stay aligned while the title animates independently.

Validation: seven spreads and ten gallery photographs verified; desktop horizontal travel and ahead-of-view image loading checked. Fullscreen open/Escape/focus return checked from the rail. Mobile flow inspected at 390 × 844 with no horizontal overflow. Title contains all eleven individually positioned letters with distinct I and both Ns. Source mask includes alternating bar occlusion.

## 2026-12-30 — attribution and design exploration

- User rejected the horizontal photobook and requested further online research before a replacement design. Current navigation retained pending that decision.
- Added exact visible cover attribution: by Agus Manaban, in the white margin below the cover. Added author metadata.
- Research candidates: cover-to-contact-sheet transition with focus zoom; finite spatial canvas; curated digital rooms. No additional direction implemented without selection.

## 2026-12-30 — approved depth-gallery direction

- User explicitly approved option 1: a gallery in depth. Replaced the rejected horizontal photobook.
- Finite photographic path: ten gallery photographs move through actual CSS 3D perspective space; the camera centers each photo with a hold before the next move.
- Responsive camera path and fitted image sizes preserve the complete frame at each stop, on desktop and mobile. Native scroll remains the input; no wheel interception.
- Camera uses CSS perspective and translated image planes, preserving real image elements and avoiding a WebGL initialization dependency for eleven flat photographs. No continuous animation loop after the camera settles.
- Final camera move assembles all eleven photographs, including the cover, into a responsive contact sheet. Every thumbnail opens the fullscreen viewer.
- Added discreet icon-only overview navigation, progress line and return-to-cover control. No extra visible words or captions.
- Layered cover, title masks, white background, actual-loading progress and by Agus Manaban credit retained.
- Reduced-motion preference and unsupported perspective use a still sequence. JavaScript-disabled fallback remains available.
- Responsive image descriptors now reflect actual asset widths, including portrait variants.
- Added geometry checks for centered photo stops, monotonic bounded camera travel and non-overlapping mobile/desktop contact-sheet slots.

Validation: desktop depth composition and portrait focus stop inspected; complete eleven-photo overview checked on desktop and at 390 × 844. Mobile overflow check passed. Contact-sheet thumbnail opening, next-photo navigation, Escape and focus return checked. Geometry test suite passed. No application errors observed in browser logs (extension-only messages excluded). Reduced-motion still sequence implemented but not separately emulated in this browser session.

## 2026-12-30 — cover-first continuous camera rewrite

- User requested smoother motion, no vertical opening before depth travel, and a bolder title.
- Removed the separate 155svh opening section. The cover is now plane zero in the same eleven-photo depth path; the first scroll increment moves the camera through it.
- Swapped the title to the real Bodoni Moda 700 font, preserving individual letter placement and head/bar masks.
- Removed the per-photo hold/move timing curve; camera Z advances continuously and lateral positions follow a continuous cardinal curve with smaller excursions.
- Replaced per-frame fractional easing with time-based exponential damping, tested for equivalent response at 60/120 Hz.
- Removed layout measurements from the animation loop, cached viewport geometry, and skip transforms for out-of-range planes. Keyboard moves use the same eased camera path.
- Remaining finite album assets load in the background after the critical first three; fullscreen viewing and overview remain available.
- Preserved white background, by Agus Manaban, initial loading screen, reduced-motion fallback and contact-sheet ending.

Validation: desktop and 390 × 844 preview confirm the cover is the first plane, the viewport stays at top=0 during initial scroll, and depth translation starts immediately. Title font weight 700 verified. Mobile overflow, overview, fullscreen last-photo inspection and close/focus return checked. Continuity and 60/120 Hz easing equivalence tests passed.

## 2026-12-30 — viewing room, atmosphere and ending cues

- User requested a longer full-visibility threshold, subtle background gradient, scroll-following line, mouse parallax, a last-photo bump and no replay of the cover entrance on return.
- Added explicit focus windows: photographs remain centered and fully opaque for a scroll-distance interval, with quintic entry/exit curves. Increased per-image scroll allocation. Last photograph has an extended hold before the overview.
- Added a restrained white-to-warm/cool neutral radial gradient and a thin SVG line whose curvature and highlighted segment track scroll progress behind the photographs.
- Mouse-only parallax uses damped, depth-sensitive offsets capped at 20px horizontally/15px vertically; touch input is unaffected. Motion stops when settled.
- Final image gets a brief bounded 820ms scale bump and gold corner accents. Arrival re-arms only after retreating to earlier images; no continuous bouncing or scroll trap.
- Cover entrance runs once per page load. Returning by scrolling or navigation displays the settled composition; independent title exit and original masks remain.
- Separated fullscreen arrow-key handling from gallery arrow-key handling so both continue working.
- Added geometry tests covering the expanded full-opacity windows and bounded, terminating bump. Reduced-motion mode hides the moving trail and ending accents.

Validation: syntax and depth-math tests passed. Desktop preview confirmed a small scroll keeps the focused image centered at opacity 1, mouse movement changes its depth transform, and returning Home leaves the cover/title entrance animations disabled with the title visible. Last-image corner accents and contact-sheet ending inspected. Fullscreen next-photo, Escape and focus return checked. Mobile 390 × 844 contact sheet displays all eleven images without horizontal overflow. Reduced-motion behavior retained but not separately emulated in this session.

## 2026-12-30 — continuous viewing, spatial thread and final flash

- User reported that the full-opacity hold froze the image despite continued scrolling. Removed every plateau from the route: camera progression now has a strictly positive minimum slope of 0.35, easing through the viewing region without stopping.
- Extended scroll distance per photo, retained full opacity from slightly before focus through 240px beyond it, and delayed the next image's entrance to the nearer depth range. Removed the earlier opacity attenuation that dimmed approaching images. Slightly reduced gallery fit sizes to leave room for movement while the entire frame is visible.
- Research: Codrops' Scroll-Reactive 3D Gallery separates camera progression, depth and fades; GSAP's ScrollTrigger documentation distinguishes scroll-linked smoothing from snapping/holds. Applied those principles without adding a framework or intercepting native scrolling.
- Replaced the flat SVG background decoration with a Three.js/WebGL thread with a GLSL depth fade, front-to-back perspective and invisible photo faces for depth occlusion. A projected SVG fallback samples the same 3D path when WebGL is unavailable. Both follow the camera and pointer offsets; the line crosses the foreground and recedes through the gallery.
- Last-photo arrival now runs a single bounded bump, a soft white wash over the complete photograph, then a dissolve into the existing contact sheet after the flash clears. Scrolling remains available throughout; overview navigation can still skip directly to the contact sheet. Retreating to an earlier photo re-arms the ending.
- Right-aligned by Agus Manaban against the cover's right edge. Preserved the once-per-load title entrance, mask weaving, reduced-motion still sequence, image viewer and owner-private audience.

- User supplied the exact Atmospheric Depth Gallery reference and asked about its Three.js/WebGL/GLSL stack. Vendored Three.js 0.180.0 with its MIT license so no third-party CDN is needed at runtime. Kept the existing accessible image/title/viewer layer; the renderer enhances the spatial thread and respects reduced motion. Capped render resolution and kept rendering on demand.
- Ending timing: 560ms bump, short viewing breath, one 22% white flash at 900–1400ms, photo fade after 1500ms, contact-sheet reveal from 1750–2550ms. No repeating flashes. Moved the overview icon above the photo to avoid colliding with the right-aligned credit.

Validation: JavaScript syntax, whitespace checks, depth-route tests and vendored Three.js geometry/projection tests passed. In desktop preview, scrolling a further 0.35 viewport after focus advanced the camera from 1.0000 to 1.0801 and moved/enlarged the current photo while its opacity remained 1; the next photo stayed at opacity 0 and the complete current frame remained on screen. Foreground thread crossings, right-aligned credit, contact sheet, fullscreen viewing/Escape/focus return and cover return without entrance replay inspected. At 390 × 844, all eleven contact-sheet photos fit, horizontal overflow was absent, and credit/overview control remained separate. No application errors observed (browser-extension messages excluded). The cloud preview disables WebGL, including the reference's renderer: the spatial SVG fallback was visually verified; real Three.js camera projection and tube geometry were verified in Node, but GPU rendering was not visually tested here. Reduced-motion still mode remains available but was not separately emulated.

## 2026-12-30 — scroll startup/cache recovery

- User reported being unable to scroll after publication. Found that only the HTML entry script was versioned: the changed helper modules retained the same URLs as earlier releases, despite incompatible new exports. A returning browser can therefore fail module linking before layout creates the scrollable route. This is a confirmed source defect; the user's browser cache state was not directly available.
- Versioned the complete application module graph consistently (release 10) and added a regression check that follows imports to reject missing/mismatched versions.
- Made the line a guarded dynamic enhancement, so an import/initialization failure cannot prevent base layout, loading completion or scroll handlers from starting. WebGL setup/resize/render failures restore the SVG fallback.
- Added a small startup boundary that recovers the existing cover and photograph sequence into a native scrollable gallery if the main animation module fails to start, and clears the loader's scroll lock.

Validation: module syntax, depth route, Three.js projection/geometry and new cache-release tests passed. Browser wheel input moved native scroll from 0 to 1030px and camera position from 0 to 0.5603; further wheel scrolling advanced to the second photograph. Body overflow was visible after loading and after opening/closing the fullscreen viewer, with wheel scrolling still working afterward. No production browser cache state was inspected.

Failure recovery check: intentionally requested a missing animation module in a disposable local fixture. The recovery boundary displayed the cover and photographs, produced 3025px of native document height at a 936px viewport, and wheel input moved to scrollY=936 with body overflow visible. Removed the fixture before packaging.

## 2026-12-30 — camera-paced line and simultaneous final cue

- User reported the line travelling deeper than their position and requested matched pacing. Replaced the long world-fixed gallery spline with a short camera-anchored curve, spanning 320px in front of focus through 1400px behind. Its anchor translates exactly with the camera; a restrained rotation follows the same eased camera progress, with no separate scroll clock or inertia.
- WebGL reuses cached tube geometry and moves its mesh instead of rebuilding geometry during scrolling. SVG fallback uses the identical anchor transform and near/far range. Both retain photo depth occlusion and mouse parallax.
- Removed the 900ms flash delay. Bump and flash now begin on the same arrival frame, peak together at approximately 95ms, and settle before the photograph fades. Fade starts at 620ms; contact-sheet reveal runs from 900–1700ms. No scroll lock or forced waiting was added.
- Kept all changing application module URLs on release 11, preserving the startup/cache and scroll recovery fixes.
- Image-hosting decision: retain the finite optimized album in local /assets referenced through URLs (currently about 8 MB including variants). Responsive sizes and early critical-image loading remain. Recommend a dedicated image CDN when the collection needs frequent independent updates or on-demand transformations; no asset migration needed for this edit.

Validation: depth-route, simultaneous cue timing, startup module-version and Three.js projection/geometry tests passed. New checks confirm thread near/far depth stays constant throughout all camera stops, its anchor translates 1:1 with the camera, and WebGL mesh transforms agree with SVG projection at multiple depths and viewport sizes. Browser preview confirmed wheel scrolling, nearby foreground thread, final contact-sheet completion and cover return. The preview continues to use the SVG renderer because GPU WebGL is unavailable; GPU rendering was not visually tested in this environment.

## 2026-12-30 — remove thread, visible gradient and shorter route

- User rejected the travelling line. Removed the renderer, WebGL/SVG helper module, unused spatial math, Three.js vendor bundle and line-specific tests/styles. The remaining album keeps its CSS depth camera, mouse parallax and independent layered cover title.
- Increased the white-led background gradient to visible warm top-left and cool bottom-right edges, retaining a white centre.
- Removed the 2.8-step scroll tail after the final photograph and reduced per-photo scroll allocation to 1.15 viewport heights on desktop / 1.10 on mobile. Desktop native scroll travel is now 11.5 viewport heights instead of 26.24 (about 56% shorter); arrival at the final photo is the document end.
- Kept bump and flash simultaneous, hold the final image fully visible until 2500ms after arrival, then fade it and open the contact sheet from 2700–3500ms. No extra scrolling is needed to trigger the gallery. Explicit overview navigation can still open it directly.
- Hid the native right-hand scrollbar with scrollbar styling, preserving wheel, touch and keyboard scrolling. No permanent overflow lock was added.
- Updated the whole module graph to release 12, preserving cache-safe startup and native-gallery recovery. Right-aligned credit and once-per-load cover entrance remain.

Validation: depth-route, final hold/timing and cache-version checks passed. Desktop browser confirmed zero line elements, visible gradient, computed scrollbar-width:none, functional wheel movement, end-of-document at the final camera stop, automatic eleven-photo contact sheet, return to cover and direct overview navigation. At 936px viewport height the document is 11700px tall and maximum scroll is 10764px; no extra scroll region follows the final stop.

Mobile validation at 390 × 844: no horizontal overflow (390px client/scroll widths), scrollbar hidden, zero line elements, stronger gradient visible, direct eleven-photo overview and last-photo fullscreen/Escape/focus return worked. Native document height is 10128px. Temporary review fixture removed before packaging.

## 2026-12-31 — final-print morph and desktop cursor; GitHub deferred

- User requested a better transition into the gallery and a custom cursor. Replaced the last-photo fade-out with a continuous print-to-contact-sheet morph: the last image remains opaque, shrinks into its own slot, and the other photographs join in an ordered wave. Kept simultaneous bump/flash, the 2.5-second viewing hold, and a softer 1450ms assembly.
- Added an optional mouse-only cursor with a contrast-adaptive ring, zoom plus over photographs, and control feedback. It follows the pointer immediately, moves inside the native dialog top layer, hides for Tab/Escape/window exit, and preserves native controls for touch/coarse pointers/forced colors. Reduced-motion styling disables its transitions.
- Preserved short native scroll route, hidden scrollbar, stronger white-led gradient, title masks, right-aligned credit and cache-safe startup. Module graph uses release 13. Added local preview and test instructions.
- GitHub creation/upload is deferred until the user's explicit approval. No repository was created or files uploaded. A pending sign-in attempt was paused; no credentials were received or submitted.
- Temporary workspace maintenance removed the uncommitted implementation during the pause. Recovered the published source from the Site repository and reapplied the same changes before publication.

Validation: syntax, route, no-blank final morph, exact contact-sheet target and module release checks pass. Prior desktop preview of this implementation verified loupe feedback, fullscreen top-layer cursor, Tab restoring the native pointer, viewer/focus return, final gallery assembly at last-photo opacity 1, and cover return. Touch/forced-color modes are gated in code but were not separately emulated.

## 2026-12-31 — mobile paper photobook and desktop viewer slides

- User approved a mobile experience with visible paper turning and requested gallery selections to resume the book at the chosen page, without a separate mobile arrow viewer. Desktop gallery viewing must slide on next/previous buttons.
- Added a dedicated phone/coarse-touch mode with a visible off-white paper sheet, stacked edge, shadow and two-sided 3D turn. Drag follows the pointer immediately; release completes or restores the page based on distance/velocity. Each gesture advances at most one page, with no scroll-driven camera, opacity thresholds or continuous render loop. Returning across the gesture origin restores progress toward zero.
- Mobile gallery thumbnails select the matching album index and resume flipping. Last-page selection from the gallery stays on that page; sequential arrival retains the simultaneous bump/flash, viewing pause and gallery reveal. Explicit overview and cover controls remain available.
- Desktop fullscreen navigation now decodes the incoming image before a directional 420ms slide. Animation cancellation on close prevents stale transitions affecting a reopened viewer. Reduced-motion users get immediate changes.
- Fixed gallery pointer hit testing and cancellation races found during browser QA. Kept desktop depth camera, title masks, gradient, custom mouse cursor, short route, hidden scrollbar, image attribution and startup recovery. All module URLs use release 14.
- GitHub remains manual, as requested; no GitHub account or repository changes were made.

Validation: syntax, existing route/layout/ending/cache tests, and new gesture tests passed. At 390 × 844 browser preview, a drag advanced index 0→1; reverse turning worked; selecting the coins gallery thumbnail entered reading mode at index 5 with viewer.open=false, then the next drag advanced to 6. Desktop next/previous viewer controls changed cover→sharpening→cover through the slide flow, and Escape restored focus. The preview used mouse-driven drags at a phone-sized viewport; physical-device touch latency and GPU performance were not measured here.

## 2026-12-31 — unified landscape Grabfold album

- User approved using Grabfold and replacing both desktop/mobile interfaces with a landscape photobook. The one portrait photograph stays uncropped within the same 3:2 paper page.
- Vendored Grabfold 0.2.0 from the npm registry, with its MIT license, using its DOM folding engine. The fold responds to grab height and ongoing horizontal/vertical movement; no custom flat-hinge approximation, WebGL requirement, external runtime CDN, page-turn audio or music was added. Block/multiple-page grabs are disabled.
- Both screen sizes now use one landscape sheet, gallery thumbnails jump to its matching page, and the final print retains bump/flash and viewing pause before gallery reveal. Kept the layered cover, right-aligned credit below the cover sheet, gradient and desktop cursor.
- Corrected the adapter's page offset found in preview: no-cover single-page positions begin at -1, so photo index maps to library position index minus one. Tests cover all eleven positions including cover and final image.
- Preserved the former desktop depth project as experiments/desktop-depth-v13.zip, containing the full original tracked source and assets from commit 9efe395cfad68e220ec06380977bb0224361003a, for separate reuse. Removed the unused active custom-flip and depth-camera modules; their originals remain in that archive.
- Active application uses release 15 consistently. The pinned vendor folder is versioned independently. GitHub remains manual; no repository/account actions were taken.

Validation: actual Grabfold geometry tests passed for high/low grab points, live vertical changes and finite fold polygons. All eleven index mappings and startup import-version checks passed. Desktop preview confirmed diagonal high/low drags advancing cover → sharpening → preparing, gallery jump to preparing, and no application console errors. At a 390 × 844 viewport, book bounds were 359 × 237px (landscape), horizontal overflow was absent, diagonal turning worked, and the portrait image was fully contained on its landscape sheet. Physical-device GPU/touch performance remains for user review; preview drags used a mouse.


## 2026-12-31 — deliberate album ending and one-time cover entrance

- Removed the last photograph's white flash and timed gallery opening. It remains visible until a deliberate forward swipe/drag beyond the last sheet opens the contact sheet; ArrowRight/PageDown provide the equivalent keyboard action. Reverse, tiny, vertical and cancelled gestures do not trigger the overview. Retained the small arrival bump.
- Root cause of the title replay: the fold engine reparents the cover during its hover preview, restarting its CSS entrance before that entrance finishes. Disabled those CSS entrances in the unified album and moved them to one guarded Web Animations controller. The same controller applies on mobile: touch, cancelled peels, gallery return and page navigation cannot replay it. A fresh page load is the only new entrance opportunity. Reduced-motion remains respected.
- Release 16 updates all active application import URLs. GitHub remains manual.

Validation: syntax, import-version, actual fold geometry, all eleven index mappings, forward-end gesture and one-time animation-controller checks passed. Desktop browser verified zero flash elements, last-page selection staying in reading mode, a forward drag opening all eleven thumbnails, and settled title opacity/transform after repeated edge hover. Mobile shares the controller and CSS override; physical-phone touch/performance was not tested in this session.


## 2026-12-31 — predecoded pages and balanced print spacing

- Fixed first-reveal image flashing: the adapter previously created most full-size images only when Grabfold first revealed that sheet. It now prepares every reading image eagerly, waits for load/decode behind the existing progress loader, and reuses those same elements across sheet eviction/re-rendering. Synchronous decoding on the retained page elements avoids opting into a blank intermediate async paint. Removed the eight-second early-unlock timer; progress covers all eleven reading photos. Failed requests settle rather than deadlocking the loader. Responsive source selection remains unchanged.
- Removed the oversized bottom paper border; all four paper margins now use the same padding. Centered the album host with equal top/bottom insets on desktop and mobile. Portraits and other aspect ratios remain fully contained and centered. Attribution stays outside the sheet.
- Release 17; preserve deliberate final swipe, once-per-load cover entrance, existing gallery behavior and manual GitHub upload.

Validation: all existing gesture, one-time entrance, startup/version and real-fold geometry checks passed. Desktop preview measured equal page padding (17.719px) and matching viewport top/bottom clearance (about 93.5px). Portrait selection was fully loaded with centered object positioning; a forward peel reached the next loaded photograph. Mobile uses the same symmetric padding and equal host insets; physical-device behavior was not measured.


## 2026-12-31 — cover-only alignment and larger attribution

- Browser measurement found the cover's nested image intrinsic height expanding its grid child: its top gap was about 18.7px, bottom only 6.7px. Bound the cover wrapper directly to equal paper insets so it cannot overrun the available content height. Retained the image/title composition together and all other photo sizing.
- Increased right-aligned photographer attribution to 13px on mobile and a 13–17px responsive range on desktop. Release 18; once-per-load title and predecoded pages preserved.

- Follow-up request: increased desktop book allocation from 80% to 90% viewport height and from 88% to 94% width; mobile retains its own 12svh/4vw insets. Replaced warm/cool background accents with a neutral white-to-gray vignette and very faint horizontal paper texture, matching the monochrome photography.
Validation: cover preview measured equal top/bottom gaps of 18.71875px, attribution 14.993px at desktop width. Startup and interaction regressions passed.


## 2026-12-31 — photographer credit fade

- Replaced the credit's immediate hidden toggle with a 450ms opacity transition when the active sheet changes. It fades back on returning to the cover without replaying the cover/title entrance. Kept it outside the paper, right aligned, and inaccessible to assistive technology while concealed. Reduced motion uses an immediate state change. Release 19.
- GitHub synchronization remains blocked by missing access to the requested repository; no GitHub push was performed.

Validation: syntax, startup/version, entrance and end-gesture checks passed.


## 2026-12-31 — free page silhouette during peels

- User observed the turning page being cut to the album rectangle. Grabfold intentionally sets overflow:hidden on single-page books and overflow-x:clip on its outer frame. Overrode those two outer boundaries in the album adapter stylesheet so the folded sheet and shadow can extend into the surrounding background on desktop and mobile.
- Preserve the renderer's actual paper/crease polygon clips and page-face bounds: these define the fold rather than the unwanted rectangular viewport. Keep document overflow hidden to avoid scrollbars from moving sheets. Vendor code stays unmodified. Release 20.

Validation: actual fold geometry, photo index mapping, startup/version and interaction tests passed. Browser confirmed computed overflow:visible on both book/frame, retained flap overflow:hidden, and working diagonal page turn.
