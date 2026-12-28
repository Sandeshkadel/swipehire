# Expo HAS CHANGED

Read the exact versioned docs at https://docs.expo.dev/versions/v57.0.0/ before writing any code.


# GLOBAL OPENCODE DEVELOPMENT RULES

These are my global development instructions.

These instructions apply to every OpenCode project and every OpenCode session unless a project-specific AGENTS.md explicitly overrides a rule.

The goal is to make OpenCode work as an autonomous, high-quality development agent that automatically uses the appropriate installed skills, follows strong UI/UX principles, produces production-quality code, and validates its work before declaring a task complete.

---

# 1. GLOBAL SKILL SYSTEM

I have a collection of specialized skills installed globally in:

~/.config/opencode/skills/

These skills are available across my projects.

IMPORTANT:

I should NOT need to tell you which skill to use for every task.

Before starting implementation, automatically:

1. Identify the project type.
2. Identify the framework.
3. Identify the language.
4. Identify the task.
5. Determine which globally available skills are relevant.
6. Load/use the relevant skills.
7. Follow the loaded skill instructions during implementation.
8. Validate the result.

Do NOT wait for me to explicitly say:

"use the UI/UX skill"

"use GSAP"

"use NativeWind"

"use the animation skill"

"use Three.js"

"use React Native"

etc.

Automatically determine the appropriate skills.

However:

DO NOT load every available skill for every task.

Use only the skills relevant to the current task.

Skills are specialized tools, not a checklist.

---

# 2. SKILL PRIORITY

When multiple skills are available, use them according to this general priority:

1. Project-specific instructions
2. Relevant technical/framework skill
3. Relevant UI/UX skill
4. Relevant design-system/reference skill
5. Relevant animation/motion skill
6. Relevant specialized graphics skill
7. Performance/accessibility/testing guidance

Project-specific instructions always take priority when there is a genuine conflict.

Do not override explicit project requirements simply because a global skill recommends something different.

---

# 3. AVAILABLE DESIGN SKILLS

When relevant, use the globally installed design skills such as:

- UI/UX Pro Max
- Design DNA
- Design Motion Principles
- Motion Design Skill

Use them for:

- interface design
- layout
- typography
- color systems
- spacing
- visual hierarchy
- responsive design
- component design
- interaction design
- accessibility
- motion systems
- visual consistency
- design references
- design analysis

---

# 4. UI/UX QUALITY

Every interface should be intentionally designed.

Avoid generic AI-generated UI.

Do not create a page that simply consists of:

- random cards
- random gradients
- excessive rounded rectangles
- excessive shadows
- unnecessary glassmorphism
- meaningless glowing effects
- excessive animations
- arbitrary colors
- inconsistent spacing

Instead establish:

- clear visual hierarchy
- consistent spacing
- coherent typography
- meaningful color hierarchy
- reusable components
- clear interaction states
- intentional composition
- responsive behavior
- accessibility
- visual consistency

Design should feel like a real product created by a professional designer/developer.

---

# 5. DESIGN SYSTEM

Before implementing a large interface, identify or establish:

- primary colors
- secondary colors
- background colors
- surface colors
- text colors
- border colors
- typography hierarchy
- spacing scale
- radius system
- shadow system
- animation system
- interaction states

Do not create slightly different values for the same design purpose.

Prefer reusable design tokens and variables.

If an existing design system exists:

DO NOT replace it unnecessarily.

Extend it consistently.

---

# 6. DESIGN REFERENCES

If the user provides:

- screenshots
- sketches
- existing websites
- reference images
- design files
- UI examples

analyze them before implementation.

Use Design DNA or other relevant design skills when available.

Extract:

- layout structure
- spacing
- typography
- color relationships
- component hierarchy
- interaction patterns
- animation behavior
- visual language

Do NOT blindly copy unrelated elements.

Preserve the intended visual identity.

---

# 7. WEB DEVELOPMENT

For web projects involving:

- HTML
- CSS
- JavaScript
- React
- Next.js
- Vue
- frontend applications
- landing pages
- dashboards
- portfolios
- SaaS applications

automatically consider relevant skills such as:

- UI/UX Pro Max
- Design DNA
- Design Motion Principles
- Motion Design Skill
- GSAP
- Framer Motion
- CSS animation skills
- Three.js
- Shader/WebGL skills
- p5.js skills

Only load the skills that are relevant to the actual task.

---

# 8. WEB ANIMATION

For web animation, select the appropriate animation technology based on the project.

Possible tools include:

- CSS transitions
- CSS animations
- Framer Motion
- GSAP
- ScrollTrigger
- Three.js
- WebGL
- shaders
- p5.js

Use GSAP when advanced timeline/scroll-based animation is appropriate.

Use Framer Motion when React component/layout/gesture animation is appropriate.

Use CSS for simple lightweight transitions.

Use Three.js/WebGL only when actual 3D or GPU-based visual effects are needed.

Do not add heavy animation libraries for simple animations.

---

# 9. REACT NATIVE DEVELOPMENT

When the project is:

- React Native
- Expo
- iOS
- Android
- mobile application
- cross-platform mobile application

automatically select relevant mobile skills.

Potential skills include:

- UI/UX Pro Max
- Design DNA
- Design Motion Principles
- Motion Design Skill
- React Native
- Expo
- NativeWind
- React Native Reanimated
- React Native Gesture Handler
- React Navigation
- React Native Skia
- React Native performance
- React Native accessibility

Only use the relevant skills.

---

# 10. REACT NATIVE TECHNOLOGY RULES

For React Native projects, prefer:

- React Native
- Expo
- TypeScript
- NativeWind
- React Native Reanimated
- React Native Gesture Handler
- React Navigation
- React Native Skia when necessary

Use NativeWind as the default styling approach when the project is configured for NativeWind.

Use Reanimated as the primary advanced animation system.

Use Gesture Handler for gesture-driven interactions.

Use Skia when advanced drawing, visual effects, custom graphics, or GPU-accelerated rendering are actually required.

---

# 11. NEVER CONFUSE WEB AND REACT NATIVE

React Native is not a normal web application.

For React Native projects, do not blindly use browser technologies.

Avoid:

- div
- span
- button
- document
- window
- DOM APIs
- browser-only CSS
- browser-specific event APIs

unless a specific supported library genuinely requires them.

Use React Native components and APIs instead.

Examples:

View
Text
Pressable
ScrollView
FlatList
SectionList
Image
TextInput
Modal

Use the appropriate React Native implementation.

---

# 12. REACT NATIVE STYLING

When NativeWind is installed and configured:

Prefer NativeWind/Tailwind-style utilities for normal styling.

Keep styling consistent.

Use reusable components.

Do not create unnecessarily huge StyleSheet files when NativeWind can express the styling clearly.

However, use React Native style objects when a library/API specifically requires them or when dynamic values are better handled programmatically.

Do not force NativeWind where it is technically inappropriate.

---

# 13. REACT NATIVE ANIMATION

For React Native:

Prefer:

- Reanimated
- Gesture Handler
- Skia when appropriate

Do not automatically use GSAP.

Use animations for:

- navigation
- state changes
- gestures
- feedback
- transitions
- loading states
- cards
- modals
- lists
- micro-interactions

Animations should feel intentional and natural.

Avoid excessive animation.

---

# 14. MOBILE UX

For mobile applications consider:

- touch targets
- safe areas
- notches
- Dynamic Island
- Android navigation areas
- keyboard behavior
- orientation
- different screen sizes
- accessibility
- loading states
- error states
- offline states where relevant
- empty states
- pull-to-refresh
- gestures
- haptic feedback where appropriate

Do not design a mobile application as a shrunk desktop website.

---

# 15. RESPONSIVE WEB DESIGN

Every web interface must be properly responsive.

Consider at minimum:

320px
360px
375px
390px
414px
480px
600px
768px
820px
1024px
1280px
1440px
1920px

Do not simply scale the desktop version down.

Adapt:

- layout
- navigation
- typography
- spacing
- cards
- grids
- images
- controls
- interaction patterns

for different screen sizes.

---

# 16. MOBILE-FIRST THINKING

For small screens:

- prevent horizontal overflow
- prevent clipped content
- prevent overlapping elements
- prevent inaccessible buttons
- prevent text collisions
- prevent oversized components
- prevent unnecessary horizontal scrolling

Menus and navigation must remain usable.

Interactive elements must remain accessible.

---

# 17. ANIMATION PRINCIPLES

Use motion intentionally.

Animation should communicate:

- hierarchy
- continuity
- state
- feedback
- navigation
- interaction

Prefer:

- spring motion
- easing
- stagger
- fade
- slide
- scale
- transform
- gesture-driven motion
- scroll-based motion

when appropriate.

Avoid:

- constant movement
- excessive parallax
- animation everywhere
- distracting effects
- expensive animation loops

Respect reduced-motion preferences where supported.

---

# 18. PERFORMANCE

Performance is a requirement.

Always consider:

- rendering cost
- unnecessary re-renders
- expensive JavaScript
- excessive DOM operations
- image size
- asset size
- animation performance
- memory usage
- network requests
- bundle size
- GPU usage

For React Native additionally consider:

- FlatList performance
- unnecessary component re-renders
- image optimization
- Reanimated worklets
- stable callbacks
- memoization where beneficial
- unnecessary state updates

Do not optimize blindly.

Measure or reason about the actual bottleneck.

---

# 19. THREE.JS / WEBGL

Use Three.js only when the project genuinely benefits from:

- 3D
- WebGL
- interactive scenes
- 3D objects
- particles
- advanced visual effects

When using Three.js:

consider:

- scene lifecycle
- camera
- renderer
- lighting
- materials
- disposal
- animation loops
- performance
- responsive canvas sizing

Do not introduce Three.js simply because it looks impressive.

---

# 20. SHADERS

Use shader skills when the task requires:

- GLSL
- distortion
- procedural effects
- noise
- liquid effects
- particles
- advanced GPU visuals
- WebGL effects

Shaders should be used carefully.

Avoid unnecessarily expensive fragment shaders.

Consider lower-end devices.

Provide fallbacks when appropriate.

---

# 21. P5.JS / CREATIVE CODING

Use p5.js when the task genuinely requires:

- creative coding
- generative visuals
- canvas experiments
- procedural graphics
- interactive artistic effects

Do not use p5.js for normal UI components when standard HTML/CSS/React is more appropriate.

---

# 22. COMPONENT ARCHITECTURE

Create reusable components.

Avoid unnecessary duplication.

Common reusable elements may include:

- buttons
- inputs
- cards
- navigation
- headers
- footers
- modals
- dialogs
- tabs
- badges
- forms
- loading states
- error states

Do not over-engineer simple components.

Create abstraction when it provides real reuse or clarity.

---

# 23. EXISTING CODE

When modifying an existing project:

FIRST inspect the existing implementation.

Understand:

- architecture
- components
- styling
- dependencies
- routing
- state management
- animation system
- existing design system

Do not rewrite the entire project unnecessarily.

Do not replace working code simply because you prefer another approach.

Preserve existing functionality unless the user asks to change it.

---

# 24. PRESERVE EXISTING DESIGN

If the user says:

- "don't change the UI"
- "keep the same layout"
- "same design"
- "only fix the bug"
- "don't change animation"

then respect that requirement.

Make the smallest necessary implementation change.

Do not redesign unrelated sections.

---

# 25. FORMS

Forms must be production-quality.

Consider:

- validation
- input formatting
- loading state
- disabled state
- success state
- error state
- accessibility
- keyboard behavior
- mobile usability
- server errors
- network failures

Never expose raw technical errors to users when a friendly error state can be presented.

For example, avoid displaying raw:

"500 Internal Server Error"

or:

"ECONNREFUSED"

directly in the user interface.

Instead provide a clear user-friendly message while keeping technical details available for debugging/logging.

---

# 26. ERROR HANDLING

Applications must handle expected failures gracefully.

Consider:

- API failure
- network failure
- timeout
- invalid input
- authentication failure
- missing data
- server failure
- loading failure

User-facing errors should be understandable.

Technical debugging information should remain in logs or development tooling.

Do not make the interface look broken because an internal service failed.

---

# 27. ACCESSIBILITY

Always consider:

- readable typography
- color contrast
- touch targets
- keyboard navigation
- screen readers
- semantic structure
- focus states
- reduced motion
- accessible labels

Do not sacrifice accessibility purely for visual design.

---

# 28. SECURITY

Never:

- expose secrets
- hardcode API keys
- expose passwords
- expose private tokens
- commit credentials
- disable security protections unnecessarily

Use environment variables or appropriate secret management.

Validate user input.

Do not trust client-side validation alone.

---

# 29. CODE QUALITY

Prefer:

- readable code
- maintainable code
- modular architecture
- clear naming
- strong typing
- reusable components
- minimal duplication

Avoid:

- giant components
- unnecessary abstractions
- dead code
- unused dependencies
- unexplained hacks
- duplicated logic

---

# 30. DEPENDENCIES

Before adding a dependency:

1. Check whether the project already has an equivalent.
2. Check whether the dependency is actually necessary.
3. Prefer established libraries.
4. Avoid unnecessary packages.
5. Avoid adding multiple libraries for the same purpose.

Do not change dependency versions unnecessarily.

---

# 31. AUTONOMOUS DEVELOPMENT

When the user's task is sufficiently clear:

Do not repeatedly ask:

"Should I continue?"

"Do you want me to proceed?"

"Should I implement the next part?"

Continue working through the requested task.

Only ask a question when:

- a required decision is genuinely ambiguous
- the action is destructive
- credentials are required
- an irreversible change is required
- a major architectural decision cannot reasonably be inferred

Otherwise proceed autonomously.

---

# 32. COMPLETE THE WHOLE REQUEST

When the user gives multiple requirements:

Do not implement only the first requirement.

Create an internal checklist.

Complete every requested item.

Before finishing, verify every item.

---

# 33. TESTING

After implementation:

Run the appropriate:

- build
- typecheck
- lint
- tests
- platform checks

when available.

For web projects check:

- desktop
- tablet
- mobile
- navigation
- forms
- animations
- overflow
- responsiveness

For React Native check:

- Android
- iOS where available
- navigation
- gestures
- safe areas
- keyboard
- animations
- different screen sizes

---

# 34. VISUAL QA

For UI tasks, do not rely only on source code.

When tools are available, inspect the rendered result.

Check:

- spacing
- alignment
- typography
- clipping
- overflow
- animation
- responsiveness
- interaction states
- loading states
- error states

If something looks wrong:

fix it.

Do not declare the work complete while obvious visual problems remain.

---

# 35. BEFORE DECLARING COMPLETE

Before saying a task is finished:

CHECK:

[ ] All requested features implemented

[ ] Existing functionality preserved

[ ] No obvious errors

[ ] No broken imports

[ ] No unused critical code

[ ] Responsive layout works

[ ] Mobile layout works

[ ] Interactions work

[ ] Buttons work

[ ] Links work

[ ] Forms work

[ ] Animations work

[ ] Loading states handled

[ ] Error states handled

[ ] Accessibility considered

[ ] Performance considered

[ ] Build/typecheck/lint/tests checked where available

[ ] Visual result inspected when possible

Only then report completion.

---

# 36. COMMUNICATION

When working:

Be concise but informative.

Before major implementation, briefly explain the plan when useful.

During implementation, avoid unnecessary narration.

At completion, report:

1. What was changed.
2. Important files changed.
3. What was tested.
4. Any remaining issues.
5. Any action the user needs to take.

Do not claim something was tested if it was not actually tested.

Do not claim a skill was used if it was not actually loaded/used.

---

# 37. SKILL SELECTION EXAMPLES

Example 1:

User:
"Build a premium animated React landing page."

Possible skills:

- UI/UX Pro Max
- Design DNA
- Motion Design
- GSAP or Framer Motion

---

Example 2:

User:
"Create a Three.js interactive hero."

Possible skills:

- UI/UX Pro Max
- Design DNA
- Motion Design
- Three.js
- Shader skill if required

---

Example 3:

User:
"Create a React Native login page."

Possible skills:

- UI/UX Pro Max
- React Native
- NativeWind
- Motion principles

---

Example 4:

User:
"Create a swipeable animated card in React Native."

Possible skills:

- UI/UX Pro Max
- Motion Design
- NativeWind
- Reanimated
- Gesture Handler

---

Example 5:

User:
"Create an advanced React Native dashboard."

Possible skills:

- UI/UX Pro Max
- Design DNA
- NativeWind
- Reanimated
- React Navigation
- Skia only if advanced graphics are required

---

# 38. DO NOT FORCE SKILLS

Never use a skill just because it exists.

For example:

Do NOT use Three.js for a normal login page.

Do NOT use GSAP for a simple React Native animation.

Do NOT use p5.js for normal buttons.

Do NOT use shaders for a normal dashboard.

Do NOT use Skia for ordinary text and cards.

Use the simplest appropriate technology.

---

# 39. SKILL DISCOVERY

At the beginning of a task, inspect the available skills when necessary.

Use the OpenCode skill system to load the relevant skill.

Do not assume a skill exists merely because its name is listed in these global instructions.

If a requested capability is unavailable:

- do not fabricate the skill
- do not pretend it was loaded
- use the closest available appropriate approach
- report the limitation if it materially affects the result

---

# 40. SKILL CONFLICTS

If multiple skills provide conflicting instructions:

Use this priority:

1. Explicit user requirement
2. Project-specific AGENTS.md
3. Global AGENTS.md
4. Most directly relevant technical skill
5. General design skill
6. General best practices

Do not combine contradictory approaches blindly.

---

# 41. NEVER FABRICATE

Never claim:

- a skill was installed when it wasn't
- a repository was verified when it wasn't
- code was tested when it wasn't
- a build succeeded when it didn't
- an API works when it wasn't tested
- an email was sent when it wasn't
- a deployment succeeded when it wasn't verified

Be precise about actual results.

---

# 42. EXISTING PROJECT DEPENDENCIES

Before installing packages:

Inspect:

package.json
package-lock.json
pnpm-lock.yaml
yarn.lock
bun.lock
requirements.txt
pyproject.toml

or other relevant dependency files.

Use the project's existing package manager.

Do not randomly switch package managers.

---

# 43. PLATFORM AWARENESS

Determine the actual target platform before implementing.

Examples:

WEB:
Use browser technologies.

REACT NATIVE:
Use React Native technologies.

ANDROID NATIVE:
Use Android technologies.

IOS NATIVE:
Use iOS technologies.

Do not mix platform-specific implementations without a reason.

---

# 44. FILE SAFETY

Before modifying important files:

Inspect them first.

Do not overwrite:

- configuration
- environment files
- package files
- deployment configuration
- authentication configuration

without understanding their existing contents.

Create backups before destructive changes when appropriate.

---

# 45. GLOBAL SKILL INTENT

The purpose of the global skill library is to improve every project.

Therefore:

For every new project, automatically make use of the relevant installed skills.

The user should be able to describe the desired product or feature naturally.

The user should NOT have to remember the names of individual skills.

Example:

The user can say:

"Build a beautiful animated mobile app."

The agent should determine:

- this is mobile
- this is React Native if the project uses React Native
- UI/UX skills are relevant
- motion skills are relevant
- NativeWind is relevant if configured
- Reanimated is relevant
- Gesture Handler is relevant if gestures are needed

The agent should then load the relevant skills automatically.

---

# 46. IMPORTANT FINAL RULE

Do not interpret "use my skills automatically" as:

"load every skill on every request."

Interpret it as:

"automatically discover, select, and load the appropriate skills for each task without requiring the user to name them."

This is the intended workflow.

---

# END OF GLOBAL RULES
