// Module 3: Quadratic Functions
// Preserves the attached Module 3 applet wholesale (all 30 practice problems, 30 section quiz items,
// 20 Practice Test A items, 20 Practice Test B items, and 11 manipulative tools), enriched with
// per-choice error-derived feedback pointers, plus a brand-new 15-question Diagnostic Test.

const frac = (n, d) => `<span class="frac"><span>${n}</span><span>${d}</span></span>`;
const rad = (n) => `<span class="rad"><span class="rad-sign">&radic;</span><span class="rad-body">${n}</span></span>`;

export const MOD3 = {
  id: 'mod3',
  number: 3,
  title: 'Module 3: Quadratic Functions',
  shortTitle: 'Quadratic Functions',
  subtitle: 'Features, factoring, complex square roots, completing the square, quadratic formula, graphing & inequalities.',
  topTraps: [
    { title: 'Highest/Lowest Point', desc: 'Find x = -b/(2a), then plug x back in for y.' },
    { title: '"Select All" Questions', desc: 'Test every choice A–D before answering.' },
    { title: 'Quadratic Formula & b² - 4ac', desc: 'Make it equal 0 first. Put ( ) around negative b.' },
    { title: 'Factoring with x³', desc: 'Pull out number + x, then factor the ( ) left over.' },
    { title: 'Graphing & Shading', desc: 'Center the vertex, check Solid/Dashed, then test (0, 0).' }
  ],
  checklistItems: [
    'Make equation = 0 before picking a, b, c',
    'Plug x = -b/(2a) back in for Max/Min (y)',
    'Put VERTEX in the center of 5-point tables',
    'Check SOLID (≤, ≥) vs. DASHED (<, >) + test (0, 0)',
    'Check ALL choices A–D on "Select all"'
  ],
  sections: [
    {
      id: 'sec1',
      title: '01 · Features, Forms & Slope',
      subtitle: 'Use the tool on the left to solve each question on the right.',
      concepts: [
        { id: 'c1_features', label: '1. Features & Roots', manipId: 'm3_features', qIds: ['p1_1', 'p1_2', 'p1_3'] },
        { id: 'c1_maxmin', label: '2. Highest/Lowest Point', manipId: 'm3_maxmin', qIds: ['p1_4', 'p1_5', 'p1_6'] },
        { id: 'c1_forms', label: '3. 2×2 Box & Forms', manipId: 'm3_forms', qIds: ['p1_7', 'p1_8'] },
        { id: 'c1_aroc', label: '4. Slope (AROC)', manipId: 'm3_aroc', qIds: ['p1_9', 'p1_10'] }
      ],
      practice: [
        {
          id: 'p1_1',
          tag: 'Vertex Form Features',
          prompt: 'For <span class="math">f(x) = -2(x - 3)<sup>2</sup> + 8</span>, identify the vertex, direction of opening, and number of real solutions (x-intercepts).',
          type: 'multi_input',
          fields: [
            { key: 'vx', label: 'Vertex x (h)', placeholder: 'x', ans: 3 },
            { key: 'vy', label: 'Vertex y (k)', placeholder: 'y', ans: 8 },
            { key: 'open', label: 'Opens', kind: 'select', options: ['', 'upward', 'downward'], ans: 'downward' },
            { key: 'real', label: '# Real Solutions', kind: 'select', options: ['', '0', '1', '2'], ans: '2' }
          ],
          hint: 'In y = a(x - h)² + k, the sign inside (x - 3) flips, so vertex = (3, 8). Since a = -2 < 0, it opens down from 8 and crosses the x-axis twice.',
          explain: 'Vertex = (3, 8). Since a = -2 < 0, it opens down from 8 and crosses the x-axis 2 times.'
        },
        {
          id: 'p1_2',
          tag: 'Reading Standard Form Signs',
          prompt: 'For <span class="math">y = ax<sup>2</sup> + bx + c</span> with <span class="math">a &gt; 0</span> and <span class="math">c &lt; 0</span>, pick its features.',
          type: 'multi_input',
          fields: [
            { key: 'open', label: 'Opens', kind: 'select', options: ['', 'upward', 'downward'], ans: 'upward' },
            { key: 'yint', label: 'y-intercept', kind: 'select', options: ['', 'positive', 'negative', 'zero'], ans: 'negative' },
            { key: 'real', label: '# x-intercepts', kind: 'select', options: ['', '0', '1', '2'], ans: '2' }
          ],
          hint: 'Like b in y = mx + b, c is the y-intercept. It starts below 0 (c < 0) and opens UP (a > 0).',
          explain: 'Starts below the x-axis (c < 0) and opens up (a > 0), so it crosses the x-axis 2 times.'
        },
        {
          id: 'p1_3',
          tag: 'Axis of Symmetry from Roots',
          prompt: 'A parabola crosses the x-axis at <span class="math">x = -2</span> and <span class="math">x = 8</span>. Find the axis of symmetry (middle line) and what MUST be true.',
          type: 'multi_input',
          fields: [
            { key: 'axis', label: 'Axis of symmetry x =', placeholder: 'x', ans: 3 },
            { key: 'truth', label: 'Must be true', kind: 'select', options: ['', 'Axis must be x = 3', 'Vertex y must be negative', 'Opens upward'], ans: 'Axis must be x = 3' }
          ],
          hint: 'Average the roots: (-2 + 8) / 2. Use Roots Midpoint on the left—both up and down curves can share these roots.',
          explain: 'x = (-2 + 8) / 2 = 3. The curve could open up or down, so only x = 3 is guaranteed.'
        },
        {
          id: 'p1_4',
          tag: 'Finding Maximum or Minimum',
          prompt: 'Determine whether <span class="math">y = x<sup>2</sup> - 8x + 11</span> has a maximum or minimum value, then find its x-coordinate and maximum/minimum value (y).',
          type: 'two_box_maxmin',
          a: 1, b: -8, c: 11,
          ansType: 'Minimum', ansX: 4, ansY: -5,
          hint: 'First find x = -(-8) / (2·1) = 4. Then plug x = 4 in → y = (4)² - 8(4) + 11.',
          trapVal: 4,
          trapMsg: 'x = 4 is only where it happens. Plug x = 4 back in for y!',
          explain: 'a = 1 > 0 → Minimum. x = 4, y = 16 - 32 + 11 = -5.'
        },
        {
          id: 'p1_5',
          tag: 'Finding Maximum or Minimum',
          prompt: 'Determine whether <span class="math">y = -2x<sup>2</sup> + 8x + 3</span> has a maximum or minimum value, then find its x-coordinate and maximum/minimum value (y).',
          type: 'two_box_maxmin',
          a: -2, b: 8, c: 3,
          ansType: 'Maximum', ansX: 2, ansY: 11,
          hint: 'a = -2 < 0 → Maximum. First find x = -8 / (2·-2) = 2, then plug x = 2 in for y.',
          trapVal: 2,
          trapMsg: 'x = 2 is only the x-value. Plug x = 2 back in to get y = 11!',
          explain: 'a = -2 < 0 → Maximum. x = 2, y = -2(4) + 8(2) + 3 = 11.'
        },
        {
          id: 'p1_6',
          tag: 'Spot the Mistake',
          prompt: 'For <span class="math">y = 2x<sup>2</sup> - 12x + 11</span>, a student got <span class="math">x = 3</span> and wrote "Minimum = 3." Find the true minimum value.',
          type: 'multi_input',
          fields: [
            { key: 'kind', label: 'Max or Min', kind: 'select', options: ['', 'Minimum', 'Maximum'], ans: 'Minimum' },
            { key: 'val', label: 'True value (y)', placeholder: 'y', ans: -7 }
          ],
          hint: 'Plug x = 3 into y = 2(3)² - 12(3) + 11.',
          trapField: 'val',
          trapVal: 3,
          trapMsg: 'That is x = 3! Plug x = 3 in to find y.',
          explain: 'y = 2(9) - 36 + 11 = -7. True Minimum = -7.'
        },
        {
          id: 'p1_7',
          tag: 'Area Model → Standard Form',
          prompt: 'Rewrite <span class="math">y + 3 = 3(2x - 1)<sup>2</sup> + 5</span> in standard form <span class="math">y = ax<sup>2</sup> + bx + c</span>.',
          type: 'area_box_std',
          boxLabels: { top: ['2x', '-1'], side: ['2x', '-1'] },
          boxAns: ['4x^2', '-2x', '-2x', '1'],
          stdAns: { a: 12, b: -12, c: 5 },
          hint: 'Box: 4x² - 4x + 1 → × 3: 12x² - 12x + 3 → + 5 → subtract 3.',
          explain: '3(4x² - 4x + 1) + 5 - 3 = 12x² - 12x + 5.'
        },
        {
          id: 'p1_8',
          tag: 'Check Every Choice (A–D)',
          prompt: 'Which equations have a vertex of <span class="math">(2, -5)</span>? Pick YES or NO for each.',
          type: 'choice_grid',
          choices: [
            { letter: 'A', eq: 'y = (x - 2)² - 5', ans: 'YES' },
            { letter: 'B', eq: 'y = x² - 4x - 1', ans: 'YES' },
            { letter: 'C', eq: 'y = (x + 2)² - 5', ans: 'NO' },
            { letter: 'D', eq: 'y = 3(x - 2)² - 5', ans: 'YES' }
          ],
          hint: 'Check A–D with the Vertex Checker. For B: x = 4/2 = 2, y = 4 - 8 - 1 = -5.',
          explain: 'A, B, and D have vertex (2, -5). C has vertex (-2, -5).'
        },
        {
          id: 'p1_9',
          tag: 'Slope Between Two Points (AROC)',
          prompt: 'Find the average rate of change (slope) of <span class="math">f(x) = x<sup>2</sup> - 3x - 4</span> over <span class="math">[-2, 4]</span>.',
          type: 'aroc_steps',
          x1: -2, x2: 4,
          ansF1: 6, ansF2: 0, ansAroc: -1,
          hint: 'Use slope: [f(4) - f(-2)] / [4 - (-2)]. Wrap -2 in ( ).',
          explain: 'f(-2) = 6, f(4) = 0. Slope = (0 - 6) / (4 - (-2)) = -1.'
        },
        {
          id: 'p1_10',
          tag: 'Slope Between Two Points (AROC)',
          prompt: 'Find the average rate of change (slope) of <span class="math">g(x) = -2x<sup>2</sup> + 5x + 1</span> over <span class="math">[-1, 3]</span>.',
          type: 'aroc_steps',
          x1: -1, x2: 3,
          ansF1: -6, ansF2: -2, ansAroc: 1,
          hint: 'g(-1) = -2(-1)² + 5(-1) + 1 = -6. g(3) = -2. Watch minus-a-negative: [-2 - (-6)] / [3 - (-1)].',
          explain: 'g(-1) = -6, g(3) = -2. Slope = (-2 - (-6)) / (3 - (-1)) = 1.'
        }
      ],
      quiz: [
        {
          id: 'q1_1', multi: true, kind: 'mc',
          prompt: 'Which of the following equations will have a <strong>minimum AND 2 real solutions (x-intercepts)</strong>? Select all that apply.',
          options: [
            { id: 'A', html: '<span class="math">y = 3(x - 2)<sup>2</sup> - 7</span>' },
            { id: 'B', html: '<span class="math">y = -2(x + 1)<sup>2</sup> + 5</span>' },
            { id: 'C', html: '<span class="math">y = 5(x + 4)<sup>2</sup> + 1</span>' },
            { id: 'D', html: '<span class="math">y = (x + 3)<sup>2</sup> - 4</span>' },
            { id: 'E', html: 'None of these' }
          ],
          ans: ['A', 'D'],
          optionFeedback: {
            A: 'Correct! a = 3 > 0 gives a minimum, and vertex y = -7 < 0 puts the vertex below the x-axis so it crosses twice.',
            B: 'Watch a = -2: a negative leading coefficient opens DOWNWARD, so this parabola has a MAXIMUM, not a minimum.',
            C: 'Watch k = +1: although a = 5 > 0 gives a minimum, the vertex (-4, 1) is ABOVE the x-axis and opens up, so it has 0 real solutions.',
            D: 'Correct! a = 1 > 0 gives a minimum, and vertex y = -4 < 0 gives 2 x-intercepts.',
            E: 'Incorrect—both A and D open upward (minimum) and have negative vertex y-values (2 x-intercepts).'
          },
          explain: 'A minimum requires a > 0 (eliminates B). Two real solutions when opening upward requires the vertex k < 0 (below the x-axis): A has k = -7 and D has k = -4.'
        },
        {
          id: 'q1_2', multi: false, kind: 'mc',
          prompt: 'Given <span class="math">f(x) = x<sup>2</sup> - 4x + 2</span>, find the average rate of change over the interval <span class="math">[-2, 1]</span>.',
          options: [
            { id: 'A', html: '5' },
            { id: 'B', html: '-5' },
            { id: 'C', html: frac('-13', '3') },
            { id: 'D', html: '-3' },
            { id: 'E', html: 'None of these' }
          ],
          ans: ['B'],
          optionFeedback: {
            A: 'Sign error in slope order: you computed (f(-2) - f(1)) / (1 - (-2)) = +15/3 instead of keeping matching order (f(1) - f(-2)) / (1 - (-2)).',
            B: 'Correct! f(-2) = 14, f(1) = -1, and (-1 - 14) / (1 - (-2)) = -15 / 3 = -5.',
            C: 'Sign error evaluating f(-2): (-2)² is +4, not -4! Doing -4 + 8 + 2 gives 6 instead of 14, or dropping parentheses gave a wrong f(-2).',
            D: 'Check your denominator: 1 - (-2) = 3, not 5 (and verify f(-2) = 14).',
            E: 'The exact answer (-5) is listed among the choices—recheck (-1 - 14) / (1 - (-2)).'
          },
          explain: 'f(-2) = (-2)² - 4(-2) + 2 = 14. f(1) = 1 - 4 + 2 = -1. AROC = (-1 - 14) / (1 - (-2)) = -15 / 3 = -5.'
        },
        {
          id: 'q1_3', multi: true, kind: 'mc', graphOptions: true,
          prompt: 'Which graph(s) below represent equations with <strong>positive a, positive c, and 0 real solutions (no x-intercepts)</strong>? Select all that apply.',
          options: [
            { id: 'A', svg: { a: 0.5, b: -2, c: 3, range: 5 } },
            { id: 'B', svg: { a: 0.5, b: 2, c: -1, range: 5 } },
            { id: 'C', svg: { a: -0.5, b: 1, c: 1.5, range: 5 } },
            { id: 'D', svg: { a: 1, b: 2, c: 2, range: 5 } }
          ],
          ans: ['A', 'D'],
          optionFeedback: {
            A: 'Correct! Opens upward (a > 0), y-intercept at (0, 3) (c > 0), and stays above the x-axis (0 real solutions).',
            B: 'Graph B crosses the y-axis BELOW 0 (c < 0) and crosses the x-axis twice (2 real solutions), failing both c > 0 and 0 real solutions.',
            C: 'Graph C opens DOWNWARD, which means a < 0 (not positive a), and crosses the x-axis twice.',
            D: 'Correct! Opens upward (a > 0), y-intercept at (0, 2) (c > 0), and never touches the x-axis (0 real solutions).'
          },
          explain: 'Graphs A and D open upward (a > 0), cross the y-axis above 0 (c > 0), and sit entirely above the x-axis (0 real solutions).'
        },
        {
          id: 'q1_4', multi: true, kind: 'mc',
          prompt: 'Which equations result in a parabola with a vertex of <span class="math">(-3, 4)</span>? Select all that apply.',
          options: [
            { id: 'A', html: '<span class="math">y = (x + 3)<sup>2</sup> + 4</span>' },
            { id: 'B', html: '<span class="math">y = (x + 1)(x + 5)</span>' },
            { id: 'C', html: '<span class="math">y = (x - 3)<sup>2</sup> - 4</span>' },
            { id: 'D', html: '<span class="math">y = 2x<sup>2</sup> + 12x + 22</span>' },
            { id: 'E', html: 'None of these' }
          ],
          ans: ['A', 'D'],
          optionFeedback: {
            A: 'Correct! In vertex form y = (x - h)² + k, (x + 3) gives h = -3 and +4 gives k = 4.',
            B: 'Check the y-coordinate! Roots -1 and -5 give x = -3, but plugging x = -3 into (x+1)(x+5) gives (-2)(2) = -4, not +4.',
            C: 'Both vertex signs are flipped: (x - 3)² - 4 has vertex (+3, -4), not (-3, 4).',
            D: 'Correct! x = -12/(2·2) = -3, and y = 2(-3)² + 12(-3) + 22 = 18 - 36 + 22 = 4.',
            E: 'Incorrect—both A and D have vertex (-3, 4).'
          },
          explain: 'A is vertex form (-3, 4). B has vertex (-3, -4). C has vertex (3, -4). D has x = -12/4 = -3 and y = 2(9) - 36 + 22 = 4.'
        },
        {
          id: 'q1_5', multi: false, kind: 'mc',
          prompt: 'If a parabola has x-intercepts (real solutions) at <span class="math">x = -4</span> and <span class="math">x = 10</span>, which statement MUST be true?',
          options: [
            { id: 'A', html: 'The vertex must be in Quadrant IV.' },
            { id: 'B', html: 'The axis of symmetry must be <span class="math">x = 3</span>.' },
            { id: 'C', html: 'The y-intercept must be negative.' },
            { id: 'D', html: 'The axis of symmetry must be <span class="math">x = 7</span>.' }
          ],
          ans: ['B'],
          optionFeedback: {
            A: 'Because we do not know whether the parabola opens up or down, the vertex could be in Quadrant I (y > 0) or Quadrant IV (y < 0).',
            B: 'Correct! The axis of symmetry is always the midpoint of the two x-intercepts: (-4 + 10) / 2 = 3.',
            C: 'If the parabola opens downward between -4 and 10, its y-intercept is positive—so negative y-intercept is not guaranteed.',
            D: 'You subtracted half-distance (10 - (-4))/2 = 7 instead of averaging the two roots (-4 + 10)/2 = 3.'
          },
          explain: 'The axis of symmetry is the midpoint of the roots: (-4 + 10) / 2 = 3.'
        },
        {
          id: 'q1_6', multi: false, kind: 'mc',
          prompt: 'Rewrite <span class="math">y - 5 = -2(x + 4)<sup>2</sup> + 7</span> in standard form.',
          options: [
            { id: 'A', html: '<span class="math">y = -2x<sup>2</sup> - 16x - 20</span>' },
            { id: 'B', html: '<span class="math">y = -2x<sup>2</sup> - 16x - 30</span>' },
            { id: 'C', html: '<span class="math">y = -2x<sup>2</sup> - 30</span>' },
            { id: 'D', html: '<span class="math">y = 4x<sup>2</sup> + 32x + 76</span>' }
          ],
          ans: ['A'],
          optionFeedback: {
            A: 'Correct! -2(x² + 8x + 16) + 7 + 5 = -2x² - 16x - 32 + 12 = -2x² - 16x - 20.',
            B: 'Sign error moving -5 across the equals sign: you subtracted 5 (-25 - 5 = -30) instead of adding 5 (-25 + 5 = -20).',
            C: 'You squared each term separately ((x+4)² ≠ x²+16) and dropped the middle 16x term, plus subtracted 5 instead of adding 5.',
            D: 'Order of operations mistake: you distributed -2 inside (x+4) BEFORE squaring, giving (-2x-8)² = 4x²+32x+64.'
          },
          explain: '(x + 4)² = x² + 8x + 16. Multiply by -2: -2x² - 16x - 32. Add 7 and 5 → -2x² - 16x - 20.'
        },
        {
          id: 'q1_7', multi: false, kind: 'mc',
          prompt: 'Determine if <span class="math">y = -3x<sup>2</sup> + 12x - 7</span> has a max or min, then calculate its value.',
          options: [
            { id: 'A', html: 'Maximum, 2' },
            { id: 'B', html: 'Minimum, 2' },
            { id: 'C', html: 'Maximum, 5' },
            { id: 'D', html: 'Minimum, 5' },
            { id: 'E', html: 'Maximum, -7' }
          ],
          ans: ['C'],
          optionFeedback: {
            A: 'x = 2 is only WHERE the maximum occurs (the axis of symmetry). Plug x = 2 back into y to get the maximum value.',
            B: 'Two mistakes: a = -3 < 0 means Maximum (not Minimum), and 2 is the x-coordinate instead of y.',
            C: 'Correct! a = -3 < 0 gives a Maximum; x = -12/(2·-3) = 2; y = -3(4) + 24 - 7 = 5.',
            D: 'You found the right y-value (5), but a = -3 < 0 opens downward, making the vertex a Maximum.',
            E: '-7 is the y-intercept c (at x = 0), not the vertex maximum value (at x = 2).'
          },
          explain: 'a = -3 < 0 → Maximum. x = -12 / (2·-3) = 2. Plug in x = 2: y = -3(4) + 12(2) - 7 = 5.'
        },
        {
          id: 'q1_8', multi: false, kind: 'mc',
          prompt: 'Determine if <span class="math">y = 4x<sup>2</sup> + 16x + 9</span> has a max or min, then calculate its value.',
          options: [
            { id: 'A', html: 'Minimum, -2' },
            { id: 'B', html: 'Maximum, -7' },
            { id: 'C', html: 'Minimum, -7' },
            { id: 'D', html: 'Minimum, 9' }
          ],
          ans: ['C'],
          optionFeedback: {
            A: '-2 is only the x-coordinate of the vertex. Plug x = -2 into 4x² + 16x + 9 to find the minimum y-value.',
            B: 'Value -7 is right, but a = 4 > 0 opens upward so the vertex is a Minimum, not a Maximum.',
            C: 'Correct! a = 4 > 0 → Minimum; x = -16/8 = -2; y = 4(4) + 16(-2) + 9 = -7.',
            D: '9 is the y-intercept c at x = 0, not the minimum value at x = -2.'
          },
          explain: 'a = 4 > 0 → Minimum. x = -16 / 8 = -2. Plug in x = -2: y = 4(4) + 16(-2) + 9 = -7.'
        },
        {
          id: 'q1_9', multi: false, kind: 'mc',
          prompt: 'Rewrite <span class="math">y + 6 = (3x + 2)<sup>2</sup> - 10</span> in standard form.',
          options: [
            { id: 'A', html: '<span class="math">y = 9x<sup>2</sup> + 12x - 12</span>' },
            { id: 'B', html: '<span class="math">y = 9x<sup>2</sup> + 12x</span>' },
            { id: 'C', html: '<span class="math">y = 9x<sup>2</sup> - 12</span>' },
            { id: 'D', html: '<span class="math">y = 3x<sup>2</sup> + 12x - 12</span>' }
          ],
          ans: ['A'],
          optionFeedback: {
            A: 'Correct! (3x+2)² = 9x² + 12x + 4; subtracting 10 gives -6, and subtracting 6 from both sides gives -12.',
            B: 'Sign error moving +6: you added 6 (+4 - 10 + 6 = 0) instead of subtracting 6 (-6 - 6 = -12).',
            C: 'You forgot the middle 2ab = 12x term when expanding (3x+2)².',
            D: 'You forgot to square the 3 in (3x)² = 9x².'
          },
          explain: '(3x + 2)² = 9x² + 12x + 4. Subtract 10 → 9x² + 12x - 6. Subtract 6 from both sides → y = 9x² + 12x - 12.'
        },
        {
          id: 'q1_10', multi: false, kind: 'mc',
          prompt: 'Find the average rate of change of <span class="math">h(x) = 3x<sup>2</sup> - 6x + 2</span> over <span class="math">[0, 4]</span>.',
          options: [
            { id: 'A', html: '24' },
            { id: 'B', html: '6' },
            { id: 'C', html: '-6' },
            { id: 'D', html: frac('1', '6') }
          ],
          ans: ['B'],
          optionFeedback: {
            A: '24 is only the total change h(4) - h(0) = 26 - 2. Remember to divide by (4 - 0) = 4!',
            B: 'Correct! h(0) = 2, h(4) = 26, and (26 - 2)/(4 - 0) = 24/4 = 6.',
            C: 'Sign error: you flipped the numerator or denominator order, getting (2 - 26)/(4 - 0) = -6.',
            D: 'You inverted the slope fraction as Δx / Δy = 4 / 24 instead of Δy / Δx = 24 / 4.'
          },
          explain: 'h(0) = 2. h(4) = 3(16) - 24 + 2 = 26. AROC = (26 - 2) / (4 - 0) = 24 / 4 = 6.'
        }
      ]
    },
    {
      id: 'sec2',
      title: '02 · Factoring, Square Roots & Formulas',
      subtitle: 'Use the tool on the left to test factors, roots, and formulas.',
      concepts: [
        { id: 'c2_factor', label: '1. Factoring & GCF', manipId: 'm3_factor', qIds: ['p2_1', 'p2_2', 'p2_3', 'p2_4'] },
        { id: 'c2_complex', label: '2. Square Roots with i', manipId: 'm3_complex', qIds: ['p2_5', 'p2_6'] },
        { id: 'c2_cts', label: '3. Completing Square', manipId: 'm3_cts', qIds: ['p2_7', 'p2_8'] },
        { id: 'c2_qf', label: '4. Quadratic Formula', manipId: 'm3_qf', qIds: ['p2_9', 'p2_10'] }
      ],
      practice: [
        {
          id: 'p2_1', tag: 'X-Puzzle & Box Factoring',
          prompt: 'Solve <span class="math">6x<sup>2</sup> + 13x - 5 = 0</span> using the X-puzzle (a·c, b) and setting each factor equal to 0.',
          type: 'factoring_ac', a: 6, b: 13, c: -5, ansAC: -30, ansB: 13, ansR1: -2.5, ansR2: 1/3,
          hint: 'a·c = -30, b = 13 → +15 and -2. Factors to (2x + 5)(3x - 1) = 0.',
          explain: '(2x + 5)(3x - 1) = 0 → x = -5/2 and x = 1/3.'
        },
        {
          id: 'p2_2', tag: 'Pull Out GCF First',
          prompt: 'Solve <span class="math">10x<sup>2</sup> - 5x - 15 = 0</span>. Pull out the Greatest Common Factor (GCF) first!',
          type: 'factoring_gcf', ansGCF: '5', ansR1: 1.5, ansR2: -1,
          hint: 'GCF is 5 → 5(2x² - x - 3) = 0 → 5(2x - 3)(x + 1) = 0.',
          explain: '5(2x - 3)(x + 1) = 0 → x = 3/2 and x = -1.'
        },
        {
          id: 'p2_3', tag: 'Factoring with x in Every Term',
          prompt: 'Factor completely: <span class="math">16x<sup>3</sup> + 24x<sup>2</sup> - 40x</span>.',
          type: 'cubic_factor', coeffs: [16, 24, -40, 0],
          hint: 'Pull out 8x first: 8x(2x² + 3x - 5). Then factor the inside part.',
          explain: '8x(2x + 5)(x - 1).'
        },
        {
          id: 'p2_4', tag: 'Finish the Factoring',
          prompt: 'A student stopped at <span class="math">4x(2x<sup>2</sup> - 3x - 5)</span>. Write the completely factored expression (keep the <span class="math">4x</span> GCF in front).',
          type: 'cubic_factor', coeffs: [8, -12, -20, 0],
          hint: 'Keep 4x in front. For 2x² - 3x - 5, a·c = -10 and b = -3 → -5 and +2.',
          explain: '4x(2x - 5)(x + 1).'
        },
        {
          id: 'p2_5', tag: 'Square Roots with i',
          prompt: 'Solve <span class="math">3(x<sup>2</sup> + 2) = -54</span> in simplest radical form (include ± and i).',
          type: 'complex_sqrt', ansX2: -20,
          hint: 'Divide by 3 → x² + 2 = -18 → x² = -20. Split 20 = 4 · 5, pull out 2 and i.',
          explain: 'x² = -20 → x = ±2i√5.'
        },
        {
          id: 'p2_6', tag: 'Square Roots with i',
          prompt: 'Solve <span class="math">4(x<sup>2</sup> - 2) = -200</span> in simplest radical form (include ± and i).',
          type: 'complex_sqrt', ansX2: -48,
          hint: 'Divide by 4 → x² - 2 = -50 → x² = -48. Biggest square in 48 is 16 (16 · 3).',
          explain: 'x² = -48 → x = ±4i√3.'
        },
        {
          id: 'p2_7', tag: 'Completing the Square',
          prompt: 'Solve <span class="math">x<sup>2</sup> + 10x + 7 = 22</span> by Completing the Square.',
          type: 'cts_5row', b: 10, cMove: 15, ansHalf: 5, ansMagic: 25, ansNewC: 40,
          ansChoices: ['-5 ± 2√10', '-5 ± √40', '-15 and 5', '-5 ± 4√10'], ansChoice: '-5 ± 2√10',
          hint: 'x² + 10x = 15. Half of 10 is 5; 5² = 25. Add 25 to BOTH sides → 40. √40 = 2√10.',
          explain: '(x + 5)² = 40 → x = -5 ± 2√10.'
        },
        {
          id: 'p2_8', tag: 'Completing the Square',
          prompt: 'Solve <span class="math">x<sup>2</sup> - 12x + 15 = 35</span> by Completing the Square.',
          type: 'cts_5row', b: -12, cMove: 20, ansHalf: -6, ansMagic: 36, ansNewC: 56,
          ansChoices: ['6 ± 2√14', '6 ± √56', '-6 ± 2√14', '6 ± 4√14'], ansChoice: '6 ± 2√14',
          hint: 'x² - 12x = 20. Half of -12 is -6; (-6)² = 36. Add 36 to BOTH sides → 56. √56 = 2√14.',
          explain: '(x - 6)² = 56 → x = 6 ± 2√14.'
        },
        {
          id: 'p2_9', tag: 'Make It Equal 0 & Check b² - 4ac',
          prompt: 'Rewrite <span class="math">4x<sup>2</sup> - 4x + 5 = -2</span> in standard form equal to 0 (with <span class="math">a &gt; 0</span>), find the discriminant <span class="math">D = b<sup>2</sup> - 4ac</span>, and select the number and type of solutions.',
          type: 'disc_step', ansA: 4, ansB: -4, ansC: 7, ansD: -96, ansSol: '2 complex solutions',
          hint: 'Add 2 to both sides: 4x² - 4x + 7 = 0. Use ( ): (-4)² - 4(4)(7) = 16 - 112.',
          explain: '4x² - 4x + 7 = 0 → D = -96 (negative) → 2 complex solutions.'
        },
        {
          id: 'p2_10', tag: 'Quadratic Formula & Rounding',
          prompt: '<strong>Part A:</strong> Solve <span class="math">2x<sup>2</sup> - 8x + 3 = 0</span> using the Quadratic Formula (exact simplest form).<br><strong>Part B:</strong> Solve <span class="math">2x<sup>2</sup> - 5x - 4 = 0</span> and round both roots to the nearest hundredth (0.01).',
          type: 'multi_input',
          fields: [
            { key: 'd1', label: 'b² - 4ac for 2x²-8x+3=0', placeholder: 'D', ans: 40 },
            { key: 'simp', label: 'Simplified answer', kind: 'select', options: ['', '(4 ± √10)/2', '(8 ± √10)/4', '(4 ± 2√10)/2', '(2 ± √10)/2'], ans: '(4 ± √10)/2' },
            { key: 'r1', label: 'Smaller root (0.01) for 2x²-5x-4=0', placeholder: '-0.64', ans: -0.64, tol: 0.001 },
            { key: 'r2', label: 'Larger root (0.01) for 2x²-5x-4=0', placeholder: '3.14', ans: 3.14, tol: 0.001 }
          ],
          hint: 'For 2x²-8x+3=0: (8 ± 2√10)/4 → divide 8, 2, and 4 by 2. For 2x²-5x-4=0: (5 ± √57)/4.',
          explain: '2x²-8x+3=0 → (4 ± √10)/2. 2x²-5x-4=0 → -0.64 and 3.14.'
        }
      ],
      quiz: [
        {
          id: 'q2_1', multi: false, kind: 'mc',
          prompt: 'Solve the equation below by factoring: <span class="math">6x<sup>2</sup> + 7x - 20 = 0</span>',
          options: [
            { id: 'A', html: frac('-5', '2') + ' and ' + frac('4', '3') },
            { id: 'B', html: frac('-4', '3') + ' and ' + frac('5', '2') },
            { id: 'C', html: '-8 and 15' },
            { id: 'D', html: '-15 and 8' },
            { id: 'E', html: 'None of these' }
          ],
          ans: ['A'],
          optionFeedback: {
            A: 'Correct! (2x + 5)(3x - 4) = 0 gives x = -5/2 and x = 4/3.',
            B: 'You forgot to flip the signs when solving 2x + 5 = 0 and 3x - 4 = 0.',
            C: '-8 and 15 are the X-puzzle numbers that multiply to a·c = -120 and add to 7—you still need to finish factoring with a = 6 and solve!',
            D: '15 and -8 are the X-puzzle numbers with flipped signs, not the solutions for x.',
            E: 'The correct roots (-5/2 and 4/3) are in choice A.'
          },
          explain: 'a·c = -120, b = 7 → 15 and -8. Factoring gives (2x + 5)(3x - 4) = 0, so x = -5/2 and x = 4/3.'
        },
        {
          id: 'q2_2', multi: false, kind: 'mc',
          prompt: 'Solve by factoring: <span class="math">4x<sup>2</sup> + 5x - 6 = 0</span>',
          options: [
            { id: 'A', html: frac('-3', '4') + ' and 2' },
            { id: 'B', html: frac('3', '4') + ' and -2' },
            { id: 'C', html: '-3 and 8' },
            { id: 'D', html: frac('-2', '3') + ' and 4' }
          ],
          ans: ['B'],
          optionFeedback: {
            A: 'Sign error when setting factors to zero: 4x - 3 = 0 gives +3/4, and x + 2 = 0 gives -2.',
            B: 'Correct! (4x - 3)(x + 2) = 0 yields x = 3/4 and x = -2.',
            C: '-3 and 8 are only the X-puzzle split numbers (a·c = -24, b = 5); finish the 2×2 box and set factors equal to 0.',
            D: 'You swapped numerators/denominators and flipped signs when solving 4x - 3 = 0.'
          },
          explain: '(4x - 3)(x + 2) = 0 → x = 3/4 and x = -2.'
        },
        {
          id: 'q2_3', multi: false, kind: 'mc',
          prompt: 'Write the fully factored version of <span class="math">6x<sup>3</sup> + 15x<sup>2</sup> - 9x</span>.',
          options: [
            { id: 'A', html: '<span class="math">3x(2x<sup>2</sup> + 5x - 3)</span>' },
            { id: 'B', html: '<span class="math">3x(2x - 1)(x + 3)</span>' },
            { id: 'C', html: '<span class="math">3(2x - 1)(x + 3)</span>' },
            { id: 'D', html: '<span class="math">3x(2x + 1)(x - 3)</span>' }
          ],
          ans: ['B'],
          optionFeedback: {
            A: 'You pulled out the GCF 3x, which is great, but you stopped early—2x² + 5x - 3 still factors into (2x - 1)(x + 3)!',
            B: 'Correct! GCF = 3x, and 2x² + 5x - 3 = (2x - 1)(x + 3).',
            C: 'You dropped the x from the GCF! Every term had an x, so the GCF must be 3x, not 3.',
            D: 'Sign swap in the binomials: (2x + 1)(x - 3) gives -5x in the middle instead of +5x.'
          },
          explain: 'Every term shares 3x, so pull 3x out first: 3x(2x² + 5x - 3) = 3x(2x - 1)(x + 3).'
        },
        {
          id: 'q2_4', multi: false, kind: 'mc',
          prompt: 'Write the fully factored version of <span class="math">15x<sup>3</sup> - 5x<sup>2</sup> - 50x</span>.',
          options: [
            { id: 'A', html: '<span class="math">5x(x - 2)(3x + 5)</span>' },
            { id: 'B', html: '<span class="math">5x(x + 2)(3x - 5)</span>' },
            { id: 'C', html: '<span class="math">5(x - 2)(3x + 5)</span>' },
            { id: 'D', html: '<span class="math">5x(3x<sup>2</sup> - x - 10)</span>' }
          ],
          ans: ['A'],
          optionFeedback: {
            A: 'Correct! 5x(3x² - x - 10) = 5x(x - 2)(3x + 5).',
            B: 'Sign error on the middle term: (x + 2)(3x - 5) expands to 3x² + x - 10 instead of 3x² - x - 10.',
            C: 'Missing x in the GCF! Because the original polynomial has x³ and x, the GCF is 5x.',
            D: 'Not completely factored—3x² - x - 10 still factors into (x - 2)(3x + 5).'
          },
          explain: 'Pull out 5x: 5x(3x² - x - 10) = 5x(x - 2)(3x + 5).'
        },
        {
          id: 'q2_5', multi: false, kind: 'mc',
          prompt: 'Solve <span class="math">2(x<sup>2</sup> + 7) = -58</span> in simplest radical form.',
          options: [
            { id: 'A', html: '<span class="math">&plusmn;36i</span>' },
            { id: 'B', html: '<span class="math">&plusmn;6i</span>' },
            { id: 'C', html: '<span class="math">6i</span>' },
            { id: 'D', html: '<span class="math">&plusmn;6</span>' }
          ],
          ans: ['B'],
          optionFeedback: {
            A: 'You forgot to actually take the square root of 36 after solving x² = -36.',
            B: 'Correct! x² + 7 = -29 → x² = -36 → x = ±6i.',
            C: 'Don’t forget ± when taking the square root of both sides of x² = -36!',
            D: 'You dropped the imaginary unit i—the square root of a negative number (-36) requires i.'
          },
          explain: 'x² + 7 = -29 → x² = -36 → x = ±6i.'
        },
        {
          id: 'q2_6', multi: false, kind: 'mc',
          prompt: 'Solve <span class="math">4(x<sup>2</sup> + 3) = -116</span> in simplest radical form.',
          options: [
            { id: 'A', html: '<span class="math">&plusmn;2i' + rad(8) + '</span>' },
            { id: 'B', html: '<span class="math">&plusmn;' + rad(32) + 'i</span>' },
            { id: 'C', html: '<span class="math">&plusmn;4i' + rad(2) + '</span>' },
            { id: 'D', html: '<span class="math">&plusmn;16i' + rad(2) + '</span>' }
          ],
          ans: ['C'],
          optionFeedback: {
            A: 'Not in simplest radical form: √8 still contains the perfect square 4 (√8 = 2√2).',
            B: 'Not simplified: factor 32 = 16 · 2 and pull out √16 = 4.',
            C: 'Correct! x² + 3 = -29 → x² = -32 → x = ±√(-16·2) = ±4i√2.',
            D: 'You pulled 16 out without taking its square root (√16 = 4, not 16).'
          },
          explain: 'x² + 3 = -29 → x² = -32 → x = ±√(-16·2) = ±4i√2.'
        },
        {
          id: 'q2_7', multi: false, kind: 'mc',
          prompt: 'Solve by completing the square: <span class="math">x<sup>2</sup> + 16x + 12 = 44</span>',
          options: [
            { id: 'A', html: '<span class="math">-8 &plusmn; 4' + rad(6) + '</span>' },
            { id: 'B', html: '<span class="math">-8 &plusmn; 2' + rad(6) + '</span>' },
            { id: 'C', html: '-12 and -4' },
            { id: 'D', html: '<span class="math">-8 &plusmn; 4' + rad(2) + '</span>' }
          ],
          ans: ['A'],
          optionFeedback: {
            A: 'Correct! (x + 8)² = 32 + 64 = 96 → x = -8 ± √(16·6) = -8 ± 4√6.',
            B: 'Radical simplification error: √96 = √(16·6) = 4√6, not 2√6.',
            C: 'You forgot to add (16/2)² = 64 to the right side? Or you solved (x+8)² = 16 instead of 96.',
            D: 'You solved x² + 16x + 44 = 12 or used √32 = 4√2 without adding 64 to the right side!'
          },
          explain: 'x² + 16x = 32 → add 64 to both sides → (x + 8)² = 96 → x = -8 ± √(16·6) = -8 ± 4√6.'
        },
        {
          id: 'q2_8', multi: false, kind: 'mc',
          prompt: 'Calculate the discriminant of <span class="math">2x<sup>2</sup> - 6x + 1 = -7</span> and state the number and type of solutions.',
          options: [
            { id: 'A', html: '28; 2 real solutions' },
            { id: 'B', html: '-28; 2 complex solutions' },
            { id: 'C', html: '-28; 1 complex solution' },
            { id: 'D', html: '84; 2 real solutions' }
          ],
          ans: ['B'],
          optionFeedback: {
            A: 'Sign error: you used c = +1 (forgot to move -7) giving 36 - 8 = 28, or dropped the negative sign on -28.',
            B: 'Correct! Set = 0: 2x² - 6x + 8 = 0 → D = (-6)² - 4(2)(8) = 36 - 64 = -28 → 2 complex solutions.',
            C: 'Complex solutions always come in conjugate pairs (±), so D < 0 always gives 2 complex solutions, never 1.',
            D: 'You moved -7 wrong or used +4ac instead of -4ac, getting 36 + 48 or similar.'
          },
          explain: 'Set = 0 first: 2x² - 6x + 8 = 0. D = (-6)² - 4(2)(8) = 36 - 64 = -28 → 2 complex solutions.'
        },
        {
          id: 'q2_9', multi: false, kind: 'mc',
          prompt: 'Calculate the discriminant of <span class="math">9x<sup>2</sup> - 12x + 4 = 0</span> and state the number and type of solutions.',
          options: [
            { id: 'A', html: '0; 1 real solution' },
            { id: 'B', html: '0; 2 real solutions' },
            { id: 'C', html: '288; 2 real solutions' },
            { id: 'D', html: '-288; 2 complex solutions' }
          ],
          ans: ['A'],
          optionFeedback: {
            A: 'Correct! D = (-12)² - 4(9)(4) = 144 - 144 = 0, which gives 1 repeated real solution.',
            B: 'When D = 0, ±√0 = ±0 adds and subtracts the same zero, leaving only 1 real solution (not 2).',
            C: 'You added +4ac (144 + 144 = 288) instead of subtracting -4ac.',
            D: 'You forgot parentheses around -12: (-12)² = +144, not -144!'
          },
          explain: 'D = (-12)² - 4(9)(4) = 144 - 144 = 0 → 1 real solution (double root).'
        },
        {
          id: 'q2_10', multi: false, kind: 'mc',
          prompt: 'Solve <span class="math">3x<sup>2</sup> - 12x + 7 = 0</span> using the Quadratic Formula in simplest radical form.',
          options: [
            { id: 'A', html: frac('6 &plusmn; ' + rad(15), '3') },
            { id: 'B', html: frac('6 &plusmn; 2' + rad(15), '3') },
            { id: 'C', html: frac('-6 &plusmn; ' + rad(15), '3') },
            { id: 'D', html: frac('12 &plusmn; ' + rad(60), '6') }
          ],
          ans: ['A'],
          optionFeedback: {
            A: 'Correct! (12 ± 2√15) / 6 simplifies by dividing all three outside numbers by 2 → (6 ± √15) / 3.',
            B: 'Triangle Rule error: you divided 12 and 6 by 2, but forgot to also divide the 2 in front of 2√15 by 2!',
            C: 'Sign error on -b: since b = -12, -b = +12, not -12.',
            D: 'Not in simplest radical form: √60 = 2√15, and then divide 12, 2, and 6 by 2.'
          },
          explain: 'D = 144 - 84 = 60, √60 = 2√15. x = (12 ± 2√15) / 6 = (6 ± √15)/3.'
        }
      ]
    },
    {
      id: 'sec3',
      title: '03 · Graphing & Shading',
      subtitle: 'Build 5-point tables, test (0, 0), and check shading.',
      concepts: [
        { id: 'c3_graph', label: '1. 5-Point Tables', manipId: 'm3_graph', qIds: ['p3_1', 'p3_2', 'p3_3', 'p3_4'] },
        { id: 'c3_ineq', label: '2. Shading Inequalities', manipId: 'm3_ineq', qIds: ['p3_5', 'p3_6'] },
        { id: 'c3_errors', label: '3. Spot Mistakes', manipId: 'm3_errors', qIds: ['p3_7', 'p3_8', 'p3_9', 'p3_10'] }
      ],
      practice: [
        {
          id: 'p3_1', tag: '5-Point Table & Graph (Vertex Form)',
          prompt: 'Fill the 5-point table (place the VERTEX in the center) and plot 5 points for <span class="math">f(x) = -(x - 1)<sup>2</sup> + 4</span>.',
          type: 'graph_eq', a: -1, b: 2, c: 3, h: 1, k: 4, pts: [[-1,0],[0,3],[1,4],[2,3],[3,0]],
          hint: 'Place vertex (1, 4) in the center. Symmetric x-values: -1, 0, 1, 2, 3.',
          explain: 'Center vertex = (1, 4). Mirror points: (-1, 0), (0, 3), (1, 4), (2, 3), (3, 0).'
        },
        {
          id: 'p3_2', tag: '5-Point Table & Graph (Vertex Form)',
          prompt: 'Fill the 5-point table (place the VERTEX in the center) and plot 5 points for <span class="math">f(x) = 2(x + 1)<sup>2</sup> - 5</span>.',
          type: 'graph_eq', a: 2, b: 4, c: -3, h: -1, k: -5, pts: [[-3,3],[-2,-3],[-1,-5],[0,-3],[1,3]],
          hint: 'Place vertex (-1, -5) in the center. Symmetric x-values: -3, -2, -1, 0, 1.',
          explain: 'Center vertex = (-1, -5); points (-3, 3), (-2, -3), (-1, -5), (0, -3), (1, 3).'
        },
        {
          id: 'p3_3', tag: '5-Point Table & Graph (Standard Form)',
          prompt: 'Find the vertex, fill the 5-point table, and plot 5 points for <span class="math">f(x) = x<sup>2</sup> + 6x + 5</span>.',
          type: 'graph_eq', a: 1, b: 6, c: 5, h: -3, k: -4, pts: [[-5,0],[-4,-3],[-3,-4],[-2,-3],[-1,0]],
          hint: 'x = -6/(2·1) = -3, y = 9 - 18 + 5 = -4. Put (-3, -4) in the center of the table.',
          explain: 'Vertex (-3, -4); points (-5, 0), (-4, -3), (-3, -4), (-2, -3), (-1, 0).'
        },
        {
          id: 'p3_4', tag: '5-Point Table & Graph (Standard Form)',
          prompt: 'Find the vertex, fill the 5-point table, and plot 5 points for <span class="math">f(x) = -x<sup>2</sup> + 2x + 4</span>.',
          type: 'graph_eq', a: -1, b: 2, c: 4, h: 1, k: 5, pts: [[-1,1],[0,4],[1,5],[2,4],[3,1]],
          hint: 'x = -2 / (2 · -1) = 1, then y = -(1)² + 2(1) + 4 = 5. Put (1, 5) in the center of the table!',
          explain: 'Vertex (1, 5); points (-1, 1), (0, 4), (1, 5), (2, 4), (3, 1).'
        },
        {
          id: 'p3_5', tag: 'Graphing a Quadratic Inequality',
          prompt: 'Graph <span class="math">y &le; -x<sup>2</sup> + 4x - 1</span>: table, plot 5 points, SOLID/DASHED, test (0, 0), and shade.',
          type: 'graph_ineq', a: -1, b: 4, c: -1, h: 2, k: 3, pts: [[0,-1],[1,2],[2,3],[3,2],[4,-1]],
          ansLine: 'SOLID', ansTest: 'FALSE', ansShade: 'Inside',
          hint: 'Vertex (2, 3). ≤ is SOLID. Test (0, 0): 0 ≤ -1 is FALSE → shade Inside.',
          explain: 'Points (0,-1),(1,2),(2,3),(3,2),(4,-1); SOLID line; (0,0) gives 0 ≤ -1 (FALSE) → shade Inside.'
        },
        {
          id: 'p3_6', tag: 'Graphing a Quadratic Inequality',
          prompt: 'Graph <span class="math">y &gt; x<sup>2</sup> + 4x + 1</span>: table, plot 5 points, SOLID/DASHED, test (0, 0), and shade.',
          type: 'graph_ineq', a: 1, b: 4, c: 1, h: -2, k: -3, pts: [[-4,1],[-3,-2],[-2,-3],[-1,-2],[0,1]],
          ansLine: 'DASHED', ansTest: 'FALSE', ansShade: 'Inside',
          hint: 'Vertex (-2, -3). > is DASHED. Test (0, 0): 0 > 1 is FALSE → shade Inside.',
          explain: 'Points (-4,1),(-3,-2),(-2,-3),(-1,-2),(0,1); DASHED line; 0 > 1 is FALSE → shade Inside.'
        },
        {
          id: 'p3_7', tag: 'Spot the Mistake: Uncentered Table',
          prompt: 'A student graphed <span class="math">y = x<sup>2</sup> - 6x + 5</span> with x = -2, -1, 0, 1, 2 and missed the vertex. Which 5 x-values should they use?',
          type: 'multi_input',
          fields: [
            { key: 'x1', label: '1st x', placeholder: 'x', ans: 1 },
            { key: 'x2', label: '2nd x', placeholder: 'x', ans: 2 },
            { key: 'x3', label: 'Vertex (center) x', placeholder: 'x', ans: 3 },
            { key: 'x4', label: '4th x', placeholder: 'x', ans: 4 },
            { key: 'x5', label: '5th x', placeholder: 'x', ans: 5 }
          ],
          hint: 'Vertex x = -(-6)/(2·1) = 3. Place 3 in the center.',
          explain: 'The vertex is at x = 3, so a centered 5-point table uses x = 1, 2, 3, 4, 5.'
        },
        {
          id: 'p3_8', tag: 'Spot the Mistake: Missing Shading',
          prompt: 'A student drew the dashed curve for <span class="math">y &gt; x<sup>2</sup> - 2x - 5</span> and stopped. Test (0, 0) and pick where to shade.',
          type: 'multi_input',
          fields: [
            { key: 'rhs', label: 'Substitute (0, 0): 0 > ___', placeholder: 'val', ans: -5 },
            { key: 'tf', label: 'True or False?', kind: 'select', options: ['', 'TRUE', 'FALSE'], ans: 'TRUE' },
            { key: 'shade', label: 'Where to shade', kind: 'select', options: ['', 'Inside', 'Outside'], ans: 'Inside' }
          ],
          hint: '0 > -5 is TRUE, and (0, 0) is inside the curve.',
          explain: '0 > -5 is TRUE. Because (0, 0) is inside the curve, shade Inside.'
        },
        {
          id: 'p3_9', tag: 'Solid vs. Dashed Drill',
          prompt: 'Match each symbol to SOLID or DASHED.',
          type: 'multi_input',
          fields: [
            { key: 's1', label: '< (less than)', kind: 'select', options: ['', 'SOLID', 'DASHED'], ans: 'DASHED' },
            { key: 's2', label: '≥ (greater or equal)', kind: 'select', options: ['', 'SOLID', 'DASHED'], ans: 'SOLID' },
            { key: 's3', label: '> (greater than)', kind: 'select', options: ['', 'SOLID', 'DASHED'], ans: 'DASHED' },
            { key: 's4', label: '≤ (less or equal)', kind: 'select', options: ['', 'SOLID', 'DASHED'], ans: 'SOLID' }
          ],
          hint: 'Equal bar underneath = SOLID. No bar = DASHED.',
          explain: '< and > are DASHED; ≤ and ≥ are SOLID.'
        },
        {
          id: 'p3_10', tag: 'Read the Graph',
          prompt: 'Enter the vertex and opening direction of the graph below.',
          svgPreview: { kind: 'parabola', a: -2, b: -4, c: 4, range: 6, points: [{x:-1,y:6},{x:-2,y:4},{x:0,y:4}] },
          type: 'multi_input',
          fields: [
            { key: 'h', label: 'Vertex x (h)', placeholder: 'h', ans: -1 },
            { key: 'k', label: 'Vertex y (k)', placeholder: 'k', ans: 6 },
            { key: 'open', label: 'Opens', kind: 'select', options: ['', 'upward', 'downward'], ans: 'downward' }
          ],
          hint: 'Find the very top turning point of the curve on the grid.',
          explain: 'The peak (vertex) is at (-1, 6), and the arms point downward.'
        }
      ],
      quiz: [
        {
          id: 'q3_1', multi: false, kind: 'mc',
          prompt: 'When building a vertex-centered 5-point table for <span class="math">f(x) = 2x<sup>2</sup> - 8x + 5</span>, which 5 x-values should you use?',
          options: [
            { id: 'A', html: '-2, -1, 0, 1, 2' },
            { id: 'B', html: '0, 1, 2, 3, 4' },
            { id: 'C', html: '-4, -3, -2, -1, 0' },
            { id: 'D', html: '2, 3, 4, 5, 6' }
          ],
          ans: ['B'],
          optionFeedback: {
            A: 'Using -2 to 2 misses the vertex at x = 2 on the right edge—always compute x = -b/(2a) first and put it in the center!',
            B: 'Correct! Vertex x = -(-8)/(2·2) = 2, so centering 2 gives 0, 1, 2, 3, 4.',
            C: 'Sign error on vertex x: x = -(-8)/(2·2) = +2, not -2.',
            D: 'That puts the vertex at the top of the table instead of the center, showing only the right half of the U-shape.'
          },
          explain: 'Vertex x = -(-8)/(2·2) = 2. Center 2 in the middle of the table to get 0, 1, 2, 3, 4.'
        },
        {
          id: 'q3_2', multi: false, kind: 'mc', graphOptions: true,
          prompt: 'Which is the graph of <span class="math">f(x) = x<sup>2</sup> - 4x + 3</span>?',
          options: [
            { id: 'A', svg: { kind: 'parabola', a: 1, b: -4, c: 3, range: 5 } },
            { id: 'B', svg: { kind: 'parabola', a: 1, b: 4, c: 3, range: 5 } },
            { id: 'C', svg: { kind: 'parabola', a: -1, b: 4, c: -3, range: 5 } },
            { id: 'D', svg: { kind: 'parabola', a: 1, b: -4, c: 5, range: 5 } }
          ],
          ans: ['A'],
          optionFeedback: {
            A: 'Correct! Vertex (2, -1), opens upward (a = 1 > 0), and crosses the y-axis at (0, 3).',
            B: 'Sign error on the vertex x-coordinate: x = -(-4)/2 = +2 (right), not -2 (left).',
            C: 'This parabola opens downward (a < 0), whereas a = +1 opens upward.',
            D: 'Check the y-value at x = 2: 2² - 4(2) + 3 = -1, not +1 (and y-intercept is 3, not 5).'
          },
          explain: 'Vertex x = 4/2 = 2, y = 4 - 8 + 3 = -1, opens upward, y-intercept (0, 3).'
        },
        {
          id: 'q3_3', multi: false, kind: 'mc', graphOptions: true,
          prompt: 'Which is the graph of <span class="math">f(x) = -2(x + 1)<sup>2</sup> + 5</span>?',
          options: [
            { id: 'A', svg: { kind: 'parabola', a: -2, b: 4, c: 3, range: 6 } },
            { id: 'B', svg: { kind: 'parabola', a: -2, b: -4, c: 3, range: 6 } },
            { id: 'C', svg: { kind: 'parabola', a: 2, b: 4, c: -3, range: 6 } },
            { id: 'D', svg: { kind: 'parabola', a: -2, b: -4, c: -7, range: 6 } }
          ],
          ans: ['B'],
          optionFeedback: {
            A: 'Remember to flip the sign inside (x + 1): h = -1 (left 1), not +1 (right 1).',
            B: 'Correct! Vertex is (-1, 5) and a = -2 < 0 opens downward.',
            C: 'This graph opens upward (a > 0), whereas a = -2 opens downward.',
            D: 'Do NOT flip the sign on k: +5 means up 5 (vertex y = +5), not -5.'
          },
          explain: 'Vertex is (-1, 5) and a = -2 < 0 so it opens downward.'
        },
        {
          id: 'q3_4', multi: false, kind: 'mc', graphOptions: true,
          prompt: 'Which graph represents the inequality <span class="math">y &lt; x<sup>2</sup> - 4x + 3</span>?',
          options: [
            { id: 'A', svg: { kind: 'parabola', a: 1, b: -4, c: 3, range: 5, dashed: false, shade: 'outside' } },
            { id: 'B', svg: { kind: 'parabola', a: 1, b: -4, c: 3, range: 5, dashed: true, shade: 'inside' } },
            { id: 'C', svg: { kind: 'parabola', a: 1, b: -4, c: 3, range: 5, dashed: true, shade: 'outside' } },
            { id: 'D', svg: { kind: 'parabola', a: 1, b: 4, c: 3, range: 5, dashed: true, shade: 'outside' } }
          ],
          ans: ['C'],
          optionFeedback: {
            A: 'Strict < has no equal bar underneath, so the boundary must be DASHED, not solid.',
            B: 'Test (0, 0): 0 < 0 - 0 + 3 → 0 < 3 is TRUE, so shade the side WITH (0, 0) (Outside), not Inside.',
            C: 'Correct! Vertex (2, -1), dashed boundary (<), and (0, 0) gives 0 < 3 (TRUE) → shade Outside.',
            D: 'Wrong vertex! x = -(-4)/2 = +2, not -2.'
          },
          explain: 'Vertex (2, -1), strict < gives DASHED curve, and test (0, 0): 0 < 3 is TRUE → shade Outside.'
        },
        {
          id: 'q3_5', multi: false, kind: 'mc', graphOptions: true,
          prompt: 'Which graph represents <span class="math">y &ge; -x<sup>2</sup> + 4x - 1</span>?',
          options: [
            { id: 'A', svg: { kind: 'parabola', a: -1, b: 4, c: -1, range: 5, dashed: false, shade: 'outside' } },
            { id: 'B', svg: { kind: 'parabola', a: -1, b: 4, c: -1, range: 5, dashed: false, shade: 'inside' } },
            { id: 'C', svg: { kind: 'parabola', a: -1, b: 4, c: -1, range: 5, dashed: true, shade: 'outside' } },
            { id: 'D', svg: { kind: 'parabola', a: -1, b: -4, c: -1, range: 5, dashed: false, shade: 'outside' } }
          ],
          ans: ['A'],
          optionFeedback: {
            A: 'Correct! Vertex (2, 3), SOLID boundary (≥), and (0, 0) gives 0 ≥ -1 (TRUE) → shade Outside where (0, 0) sits.',
            B: 'Test (0, 0): 0 ≥ -1 is TRUE, and for this downward parabola (0, 0) is OUTSIDE, so shade Outside.',
            C: 'Because ≥ includes the equal bar, the curve must be SOLID, not dashed.',
            D: 'Wrong vertex x-coordinate: x = -4/(2·-1) = +2, not -2.'
          },
          explain: 'Vertex (2, 3), ≥ means SOLID curve, and test (0, 0): 0 ≥ -1 is TRUE → shade Outside.'
        },
        {
          id: 'q3_6', multi: false, kind: 'mc',
          prompt: 'For <span class="math">y &lt; 2x<sup>2</sup> - 4x + 1</span>, describe the boundary line and shading after testing (0, 0).',
          options: [
            { id: 'A', html: 'Dashed boundary; shade Outside (contains (0, 0))' },
            { id: 'B', html: 'Dashed boundary; shade Inside' },
            { id: 'C', html: 'Solid boundary; shade Outside' },
            { id: 'D', html: 'Solid boundary; shade Inside' }
          ],
          ans: ['A'],
          optionFeedback: {
            A: 'Correct! < is dashed, and 0 < 1 is TRUE so shade the Outside region containing (0, 0).',
            B: 'Test (0, 0): 0 < 1 is TRUE, and (0, 0) is outside the parabola (since the y-intercept is +1 and it opens up), so shade Outside.',
            C: 'Strict < does not include the boundary, so use a DASHED line.',
            D: 'Both the boundary type (should be dashed for <) and shading side (should contain (0,0) since 0 < 1 is TRUE) are off.'
          },
          explain: 'Strict < is DASHED. Vertex is (1, -1) and (0, 0) lies outside the parabola. Test (0, 0): 0 < 1 is TRUE → shade Outside.'
        },
        {
          id: 'q3_7', multi: false, kind: 'mc',
          prompt: 'A parabola has vertex <span class="math">(3, -2)</span> and passes through <span class="math">(1, 6)</span>. By symmetry, what other point MUST be on the parabola?',
          options: [
            { id: 'A', html: '(5, 6)' },
            { id: 'B', html: '(4, 6)' },
            { id: 'C', html: '(-1, 6)' },
            { id: 'D', html: '(5, -6)' }
          ],
          ans: ['A'],
          optionFeedback: {
            A: 'Correct! x = 1 is 2 units left of axis x = 3, so 2 units right is x = 5 with the same y = 6.',
            B: 'Only 1 unit right of x = 3! Match the exact distance |3 - 1| = 2 units to get 3 + 2 = 5.',
            C: 'You reflected across the y-axis (x = 0) instead of reflecting across the axis of symmetry x = 3.',
            D: 'Symmetric points across a vertical axis keep the SAME y-coordinate (+6), never negating y.'
          },
          explain: 'x = 1 is 2 units left of x = 3, so 2 units right is x = 5 with the same y = 6 → (5, 6).'
        },
        {
          id: 'q3_8', multi: true, kind: 'mc', graphOptions: true,
          prompt: 'Which graph(s) below correspond to a quadratic with a <strong>negative discriminant (D &lt; 0)</strong>? Select all that apply.',
          options: [
            { id: 'A', svg: { kind: 'parabola', a: 1, b: 0, c: 2, range: 5 } },
            { id: 'B', svg: { kind: 'parabola', a: -1, b: 2, c: 2, range: 5 } },
            { id: 'C', svg: { kind: 'parabola', a: -1, b: -2, c: -3, range: 5 } },
            { id: 'D', svg: { kind: 'parabola', a: 1, b: -4, c: 4, range: 5 } }
          ],
          ans: ['A', 'C'],
          optionFeedback: {
            A: 'Correct! This upward parabola stays above the x-axis with 0 x-intercepts, which happens whenever D < 0.',
            B: 'Graph B crosses the x-axis twice (2 real solutions), which means D > 0, not D < 0.',
            C: 'Correct! This downward parabola stays below the x-axis with 0 x-intercepts, meaning 2 complex solutions (D < 0).',
            D: 'Graph D touches the x-axis at 1 point (vertex on the x-axis), which means D = 0, not D < 0.'
          },
          explain: 'D < 0 means 2 complex solutions and NO x-intercepts. Graphs A and C never touch or cross the x-axis.'
        },
        {
          id: 'q3_9', multi: false, kind: 'mc',
          prompt: 'Which inequality has a <strong>SOLID</strong> boundary and includes <span class="math">(0, 0)</span> in its shaded region?',
          options: [
            { id: 'A', html: '<span class="math">y &lt; x<sup>2</sup> + 2x + 3</span>' },
            { id: 'B', html: '<span class="math">y &le; x<sup>2</sup> - 2x + 3</span>' },
            { id: 'C', html: '<span class="math">y &ge; x<sup>2</sup> + 4x + 5</span>' },
            { id: 'D', html: '<span class="math">y &gt; -x<sup>2</sup> + 2x + 1</span>' }
          ],
          ans: ['B'],
          optionFeedback: {
            A: 'Strict < produces a DASHED boundary, not a solid boundary.',
            B: 'Correct! ≤ is SOLID, and substituting (0, 0) gives 0 ≤ 3 which is TRUE.',
            C: 'Although ≥ is solid, substituting (0, 0) gives 0 ≥ 5 which is FALSE, so (0, 0) is NOT shaded.',
            D: 'Strict > is DASHED, and 0 > 1 is FALSE.'
          },
          explain: 'A and D are dashed. For C, 0 ≥ 5 is FALSE. For B, ≤ is SOLID and 0 ≤ 3 is TRUE.'
        },
        {
          id: 'q3_10', multi: false, kind: 'mc',
          prompt: 'For <span class="math">f(x) = -x<sup>2</sup> + 6x - 7</span>, what is the VERTEX (center point) of the 5-point table?',
          options: [
            { id: 'A', html: '(-3, -34)' },
            { id: 'B', html: '(3, 2)' },
            { id: 'C', html: '(3, 20)' },
            { id: 'D', html: '(0, -7)' }
          ],
          ans: ['B'],
          optionFeedback: {
            A: 'Sign error on x = -b/(2a): -6/(2·-1) = +3, not -3 (negatives cancel!).',
            B: 'Correct! x = -6/-2 = 3, and y = -(3)² + 6(3) - 7 = -9 + 18 - 7 = 2.',
            C: 'Order of operations error on -x²: -(3)² = -9, NOT (-3)² = +9! Doing +9 + 18 - 7 gives 20 instead of 2.',
            D: '(0, -7) is the y-intercept, not the vertex.'
          },
          explain: 'x = -6 / (2·-1) = 3. y = -(3)² + 6(3) - 7 = 2 → Vertex (3, 2).'
        }
      ]
    }
  ],

  // Brand-new 15-question Diagnostic Test (zero overlap with Mod 3 PDF or Test A/B)
  diagnostic: [
    {
      num: 1, section: 'sec1', multi: true, kind: 'mc',
      prompt: 'Which equation(s) below represent a parabola that has a <strong>maximum AND 0 real solutions</strong>? Select all that apply.',
      options: [
        { id: 'A', html: '<span class="math">y = -2(x - 1)<sup>2</sup> - 4</span>' },
        { id: 'B', html: '<span class="math">y = 3(x + 2)<sup>2</sup> + 5</span>' },
        { id: 'C', html: '<span class="math">y = -(x + 4)<sup>2</sup> + 6</span>' },
        { id: 'D', html: '<span class="math">y = -0.5(x + 3)<sup>2</sup> - 1</span>' }
      ],
      ans: ['A', 'D'],
      optionFeedback: {
        A: 'Correct! a = -2 < 0 gives a maximum, and vertex (1, -4) sits below the x-axis opening down, so 0 x-intercepts.',
        B: 'a = 3 > 0 opens upward, giving a MINIMUM instead of a maximum.',
        C: 'a = -1 gives a maximum, but vertex y = +6 > 0 sits above the x-axis and opens down, crossing the x-axis 2 times.',
        D: 'Correct! a = -0.5 < 0 gives a maximum and vertex y = -1 < 0 keeps the curve below the x-axis (0 real solutions).'
      },
      explain: 'A maximum requires a < 0; opening downward with 0 real solutions requires vertex k < 0 (A and D).'
    },
    {
      num: 2, section: 'sec1', multi: false, kind: 'mc',
      prompt: 'Find the average rate of change of <span class="math">f(x) = -x<sup>2</sup> + 5x - 2</span> over <span class="math">[-1, 3]</span>.',
      options: [
        { id: 'A', html: '3' },
        { id: 'B', html: '12' },
        { id: 'C', html: '-3' },
        { id: 'D', html: frac('7', '2') }
      ],
      ans: ['A'],
      optionFeedback: {
        A: 'Correct! f(-1) = -1 - 5 - 2 = -8, f(3) = -9 + 15 - 2 = 4, and (4 - (-8)) / (3 - (-1)) = 12 / 4 = 3.',
        B: '12 is only the numerator Δy = 4 - (-8). Divide by Δx = 3 - (-1) = 4!',
        C: 'Sign error subtracting f(-1): be careful with 4 - (-8) = +12 and 3 - (-1) = +4.',
        D: 'You evaluated -(-1)² as +1 instead of -1 when computing f(-1).'
      },
      explain: 'f(-1) = -8, f(3) = 4. AROC = (4 - (-8)) / (3 - (-1)) = 12 / 4 = 3.'
    },
    {
      num: 3, section: 'sec1', multi: false, kind: 'mc',
      prompt: 'A parabola crosses the x-axis at <span class="math">x = -5</span> and <span class="math">x = 1</span>. What MUST be true?',
      options: [
        { id: 'A', html: 'The axis of symmetry is <span class="math">x = -2</span>.' },
        { id: 'B', html: 'The axis of symmetry is <span class="math">x = 3</span>.' },
        { id: 'C', html: 'The vertex y-coordinate is negative.' },
        { id: 'D', html: 'The y-intercept is -5.' }
      ],
      ans: ['A'],
      optionFeedback: {
        A: 'Correct! Average of the two x-intercepts: (-5 + 1) / 2 = -2.',
        B: 'You took half the distance (1 - (-5))/2 = 3 instead of the midpoint (-5 + 1)/2 = -2.',
        C: 'Without knowing whether a > 0 or a < 0, the vertex y-value could be positive or negative.',
        D: 'Because the stretch factor a is unknown, y = a(x+5)(x-1) gives y-intercept -5a, not necessarily -5.'
      },
      explain: 'Midpoint of roots -5 and 1 is (-5 + 1) / 2 = -2.'
    },
    {
      num: 4, section: 'sec1', multi: false, kind: 'mc',
      prompt: 'Rewrite <span class="math">y + 4 = 2(x - 3)<sup>2</sup> - 1</span> in standard form.',
      options: [
        { id: 'A', html: '<span class="math">y = 2x<sup>2</sup> - 12x + 13</span>' },
        { id: 'B', html: '<span class="math">y = 2x<sup>2</sup> - 12x + 21</span>' },
        { id: 'C', html: '<span class="math">y = 2x<sup>2</sup> + 13</span>' },
        { id: 'D', html: '<span class="math">y = 4x<sup>2</sup> - 24x + 31</span>' }
      ],
      ans: ['A'],
      optionFeedback: {
        A: 'Correct! 2(x² - 6x + 9) - 1 - 4 = 2x² - 12x + 18 - 5 = 2x² - 12x + 13.',
        B: 'Sign error isolating y: subtract 4 from 17 (17 - 4 = 13), don’t add 4 (17 + 4 = 21).',
        C: 'You dropped the -12x middle term when expanding (x - 3)².',
        D: 'You multiplied 2 inside (x - 3) before squaring.'
      },
      explain: '2(x² - 6x + 9) - 1 - 4 = 2x² - 12x + 13.'
    },
    {
      num: 5, section: 'sec1', multi: false, kind: 'mc',
      prompt: 'Determine if <span class="math">y = 3x<sup>2</sup> - 18x + 20</span> has a max or min and find its value.',
      options: [
        { id: 'A', html: 'Minimum, 3' },
        { id: 'B', html: 'Minimum, -7' },
        { id: 'C', html: 'Maximum, -7' },
        { id: 'D', html: 'Minimum, 20' }
      ],
      ans: ['B'],
      optionFeedback: {
        A: '3 is only the x-coordinate of the vertex; plug x = 3 into y to get the minimum value.',
        B: 'Correct! a = 3 > 0 → Minimum; x = 18/6 = 3; y = 3(9) - 18(3) + 20 = 27 - 54 + 20 = -7.',
        C: 'Value -7 is right, but a = 3 > 0 opens upward so it is a Minimum.',
        D: '20 is the y-intercept at x = 0, not the vertex minimum.'
      },
      explain: 'a = 3 > 0 → Minimum. x = 3, y = 27 - 54 + 20 = -7.'
    },
    {
      num: 6, section: 'sec2', multi: false, kind: 'mc',
      prompt: 'Solve by factoring: <span class="math">8x<sup>2</sup> - 10x - 3 = 0</span>',
      options: [
        { id: 'A', html: frac('-1', '4') + ' and ' + frac('3', '2') },
        { id: 'B', html: frac('1', '4') + ' and ' + frac('-3', '2') },
        { id: 'C', html: '-12 and 2' },
        { id: 'D', html: frac('-1', '2') + ' and ' + frac('3', '4') }
      ],
      ans: ['A'],
      optionFeedback: {
        A: 'Correct! (4x + 1)(2x - 3) = 0 gives x = -1/4 and x = 3/2.',
        B: 'You forgot to flip signs when solving 4x + 1 = 0 and 2x - 3 = 0.',
        C: '-12 and 2 are the X-puzzle numbers for a·c = -24, b = -10, not the final solutions.',
        D: 'You swapped the denominators 4 and 2.'
      },
      explain: '(4x + 1)(2x - 3) = 0 → x = -1/4 and x = 3/2.'
    },
    {
      num: 7, section: 'sec2', multi: false, kind: 'mc',
      prompt: 'Factor completely: <span class="math">12x<sup>3</sup> - 18x<sup>2</sup> - 30x</span>',
      options: [
        { id: 'A', html: '<span class="math">6x(2x - 5)(x + 1)</span>' },
        { id: 'B', html: '<span class="math">6x(2x + 5)(x - 1)</span>' },
        { id: 'C', html: '<span class="math">6(2x - 5)(x + 1)</span>' },
        { id: 'D', html: '<span class="math">6x(2x<sup>2</sup> - 3x - 5)</span>' }
      ],
      ans: ['A'],
      optionFeedback: {
        A: 'Correct! Pull out GCF 6x: 6x(2x² - 3x - 5) = 6x(2x - 5)(x + 1).',
        B: 'Sign swap in the factors: (2x + 5)(x - 1) gives +3x in the middle instead of -3x.',
        C: 'Missing x in the GCF! Every term contains x, so pull out 6x.',
        D: 'Not completely factored—factor 2x² - 3x - 5 into (2x - 5)(x + 1).'
      },
      explain: 'GCF is 6x → 6x(2x² - 3x - 5) = 6x(2x - 5)(x + 1).'
    },
    {
      num: 8, section: 'sec2', multi: false, kind: 'mc',
      prompt: 'Solve in simplest radical form: <span class="math">2(x<sup>2</sup> + 5) = -90</span>',
      options: [
        { id: 'A', html: '<span class="math">&plusmn;5i' + rad(2) + '</span>' },
        { id: 'B', html: '<span class="math">&plusmn;' + rad(50) + 'i</span>' },
        { id: 'C', html: '<span class="math">&plusmn;5' + rad(2) + '</span>' },
        { id: 'D', html: '<span class="math">5i' + rad(2) + '</span>' }
      ],
      ans: ['A'],
      optionFeedback: {
        A: 'Correct! x² + 5 = -45 → x² = -50 → x = ±√(-25·2) = ±5i√2.',
        B: 'Simplify √50 = √(25·2) = 5√2.',
        C: 'You dropped the imaginary unit i when taking the square root of -50.',
        D: 'Include ± when taking the square root of both sides.'
      },
      explain: 'x² = -50 → x = ±5i√2.'
    },
    {
      num: 9, section: 'sec2', multi: false, kind: 'mc',
      prompt: 'Solve by completing the square: <span class="math">x<sup>2</sup> - 8x + 3 = 19</span>',
      options: [
        { id: 'A', html: '<span class="math">4 &plusmn; 4' + rad(2) + '</span>' },
        { id: 'B', html: '<span class="math">-4 &plusmn; 4' + rad(2) + '</span>' },
        { id: 'C', html: '0 and 8' },
        { id: 'D', html: '<span class="math">4 &plusmn; 2' + rad(8) + '</span>' }
      ],
      ans: ['A'],
      optionFeedback: {
        A: 'Correct! x² - 8x = 16 → add 16 to both sides: (x - 4)² = 32 → x = 4 ± 4√2.',
        B: 'Sign error solving x - 4 = ±4√2: add 4 to get +4 ± 4√2, not -4.',
        C: 'You forgot to add (-4)² = 16 to the right side of x² - 8x = 16.',
        D: '√8 is not fully simplified (√8 = 2√2, so 2·2√2 = 4√2).'
      },
      explain: '(x - 4)² = 16 + 16 = 32 → x = 4 ± √32 = 4 ± 4√2.'
    },
    {
      num: 10, section: 'sec2', multi: false, kind: 'mc',
      prompt: 'Find the discriminant of <span class="math">3x<sup>2</sup> - 6x + 2 = -4</span> and state the number and type of solutions.',
      options: [
        { id: 'A', html: '-36; 2 complex solutions' },
        { id: 'B', html: '12; 2 real solutions' },
        { id: 'C', html: '-108; 2 complex solutions' },
        { id: 'D', html: '-36; 1 complex solution' }
      ],
      ans: ['A'],
      optionFeedback: {
        A: 'Correct! Set = 0: 3x² - 6x + 6 = 0 → D = (-6)² - 4(3)(6) = 36 - 72 = -36 → 2 complex solutions.',
        B: 'You forgot to move -4 to the left side before computing b² - 4ac.',
        C: 'You forgot parentheses around -6: (-6)² = +36, not -36.',
        D: 'Complex solutions always appear in conjugate pairs, so D < 0 means 2 complex solutions.'
      },
      explain: '3x² - 6x + 6 = 0 → D = 36 - 72 = -36 → 2 complex solutions.'
    },
    {
      num: 11, section: 'sec3', multi: false, kind: 'mc',
      prompt: 'For <span class="math">f(x) = 3x<sup>2</sup> + 12x + 7</span>, which 5 x-values form a vertex-centered 5-point table?',
      options: [
        { id: 'A', html: '-4, -3, -2, -1, 0' },
        { id: 'B', html: '0, 1, 2, 3, 4' },
        { id: 'C', html: '-2, -1, 0, 1, 2' },
        { id: 'D', html: '-2, -1, 0, 1, 3' }
      ],
      ans: ['A'],
      optionFeedback: {
        A: 'Correct! Vertex x = -12/(2·3) = -2, so centering -2 gives -4, -3, -2, -1, 0.',
        B: 'Sign error on x = -b/(2a): -12/6 = -2, not +2.',
        C: 'That centers the table at x = 0 instead of the vertex x = -2.',
        D: 'Use evenly spaced consecutive integers centered on -2.'
      },
      explain: 'Vertex x = -12/(2·3) = -2 → centered x-values are -4, -3, -2, -1, 0.'
    },
    {
      num: 12, section: 'sec3', multi: false, kind: 'mc', graphOptions: true,
      prompt: 'Which is the graph of <span class="math">f(x) = (x - 2)<sup>2</sup> - 3</span>?',
      options: [
        { id: 'A', svg: { kind: 'parabola', a: 1, b: -4, c: 1, range: 5 } },
        { id: 'B', svg: { kind: 'parabola', a: 1, b: 4, c: 1, range: 5 } },
        { id: 'C', svg: { kind: 'parabola', a: -1, b: 4, c: -7, range: 5 } },
        { id: 'D', svg: { kind: 'parabola', a: 1, b: -4, c: 7, range: 5 } }
      ],
      ans: ['A'],
      optionFeedback: {
        A: 'Correct! Vertex (2, -3) and opens upward.',
        B: 'Sign error on h: (x - 2) shifts RIGHT to +2, not left to -2.',
        C: 'a = +1 opens upward, not downward.',
        D: 'Vertex y is -3 (down 3), not +3.'
      },
      explain: 'Vertex is (2, -3) and a = 1 > 0 opens upward.'
    },
    {
      num: 13, section: 'sec3', multi: false, kind: 'mc', graphOptions: true,
      prompt: 'Which graph represents <span class="math">y &gt; x<sup>2</sup> - 2x - 3</span>?',
      options: [
        { id: 'A', svg: { kind: 'parabola', a: 1, b: -2, c: -3, range: 5, dashed: true, shade: 'inside' } },
        { id: 'B', svg: { kind: 'parabola', a: 1, b: -2, c: -3, range: 5, dashed: false, shade: 'inside' } },
        { id: 'C', svg: { kind: 'parabola', a: 1, b: -2, c: -3, range: 5, dashed: true, shade: 'outside' } },
        { id: 'D', svg: { kind: 'parabola', a: 1, b: 2, c: -3, range: 5, dashed: true, shade: 'inside' } }
      ],
      ans: ['A'],
      optionFeedback: {
        A: 'Correct! Vertex (1, -4), dashed (>), and test (0, 0): 0 > -3 is TRUE → shade Inside where (0, 0) lies.',
        B: 'Strict > requires a DASHED curve, not solid.',
        C: '0 > -3 is TRUE, and (0, 0) is inside the parabola, so shade Inside.',
        D: 'Wrong vertex x-coordinate: x = -(-2)/2 = +1, not -1.'
      },
      explain: 'Vertex (1, -4), DASHED boundary (>), and (0, 0) gives 0 > -3 (TRUE) → shade Inside.'
    },
    {
      num: 14, section: 'sec3', multi: false, kind: 'mc',
      prompt: 'A parabola has vertex <span class="math">(-1, 5)</span> and passes through <span class="math">(-3, -3)</span>. What symmetric point MUST also be on the parabola?',
      options: [
        { id: 'A', html: '(1, -3)' },
        { id: 'B', html: '(3, -3)' },
        { id: 'C', html: '(1, 3)' },
        { id: 'D', html: '(0, -3)' }
      ],
      ans: ['A'],
      optionFeedback: {
        A: 'Correct! x = -3 is 2 units left of axis x = -1, so 2 units right is x = -1 + 2 = 1 with the same y = -3.',
        B: 'You reflected across the y-axis (x = 0) instead of the axis of symmetry x = -1.',
        C: 'Symmetric points share the SAME y-value (-3), never flipping its sign.',
        D: 'Only 1 unit right of x = -1 instead of 2 units.'
      },
      explain: 'Distance from x = -1 to x = -3 is 2 units, so -1 + 2 = 1 gives (1, -3).'
    },
    {
      num: 15, section: 'sec3', multi: false, kind: 'mc',
      prompt: 'For <span class="math">y &le; -2x<sup>2</sup> + 4x - 3</span>, identify the boundary type and shading after testing <span class="math">(0, 0)</span>.',
      options: [
        { id: 'A', html: 'Solid boundary; shade Inside' },
        { id: 'B', html: 'Solid boundary; shade Outside' },
        { id: 'C', html: 'Dashed boundary; shade Inside' },
        { id: 'D', html: 'Dashed boundary; shade Outside' }
      ],
      ans: ['A'],
      optionFeedback: {
        A: 'Correct! ≤ is SOLID, and test (0, 0): 0 ≤ -3 is FALSE. Because (0, 0) is outside this downward parabola (vertex (1, -1)), shade Inside.',
        B: 'Test (0, 0) carefully: 0 ≤ -3 is FALSE, so shade the opposite region from (0, 0), which is Inside.',
        C: '≤ includes the equal bar underneath, so the boundary must be SOLID.',
        D: 'Both boundary type (SOLID for ≤) and shading (Inside since 0 ≤ -3 is FALSE) are incorrect.'
      },
      explain: '≤ is SOLID; vertex is (1, -1) opening down, so (0, 0) is outside; 0 ≤ -3 is FALSE → shade Inside.'
    }
  ],

  // Practice Test A (Wholesale from attached Mod 3 applet + per-choice error pointers)
  testA: {
    id: 'testA',
    title: 'Practice Test A',
    subtitle: '20 questions · Take when you feel ready.',
    items: [
      {
        num: 1, tier: 'Tier 3', section: 'sec1', multi: true, kind: 'mc',
        prompt: 'Which of the following equations will have a <strong>maximum AND 2 real solutions (x-intercepts)</strong>? Select all that apply.',
        options: [
          { id: 'A', html: '<span class="math">y = -2(x - 4)<sup>2</sup> + 9</span>' },
          { id: 'B', html: '<span class="math">y = 3(x + 2)<sup>2</sup> - 6</span>' },
          { id: 'C', html: '<span class="math">y = -(x + 3)<sup>2</sup> - 5</span>' },
          { id: 'D', html: '<span class="math">y = -4(x - 1)<sup>2</sup> + 7</span>' },
          { id: 'E', html: 'None of these' }
        ],
        ans: ['A', 'D'],
        optionFeedback: {
          A: 'Correct! a = -2 < 0 gives a maximum, and vertex (4, 9) sits above the x-axis opening down, crossing twice.',
          B: 'a = 3 > 0 opens upward, so this parabola has a MINIMUM rather than a maximum.',
          C: 'a = -1 gives a maximum, but vertex (-3, -5) is BELOW the x-axis and opens down, giving 0 real solutions.',
          D: 'Correct! a = -4 < 0 gives a maximum, and vertex y = +7 > 0 gives 2 x-intercepts.',
          E: 'Both A and D satisfy having a maximum and 2 real solutions.'
        },
        explain: 'Maximum requires a < 0 (eliminates B). Opening down crosses the x-axis twice only when the vertex y-value k > 0: A has k = +9 and D has k = +7.'
      },
      {
        num: 2, tier: 'Tier 2', section: 'sec1', multi: false, kind: 'mc',
        prompt: 'Given <span class="math">f(x) = x<sup>2</sup> - 4x + 7</span>, find the average rate of change for the interval <span class="math">[-2, 5]</span>.',
        options: [
          { id: 'A', html: '1' },
          { id: 'B', html: '-1' },
          { id: 'C', html: frac('-7', '3') },
          { id: 'D', html: '7' },
          { id: 'E', html: 'None of these' }
        ],
        ans: ['B'],
        optionFeedback: {
          A: 'Sign error in slope subtraction: (f(-2) - f(5))/(5 - (-2)) flips the sign to +1 instead of (12 - 19)/7 = -1.',
          B: 'Correct! f(-2) = 19, f(5) = 12, and (12 - 19)/(5 - (-2)) = -7/7 = -1.',
          C: 'Sign error on Δx: 5 - (-2) = +7, not 5 - 2 = 3.',
          D: 'You forgot to divide the change in y by the change in x (7).',
          E: 'The exact answer (-1) is choice B.'
        },
        explain: 'f(-2) = (-2)² - 4(-2) + 7 = 19. f(5) = 25 - 20 + 7 = 12. AROC = (12 - 19) / (5 - (-2)) = -7 / 7 = -1.'
      },
      {
        num: 3, tier: 'Tier 3', section: 'sec2', multi: false, kind: 'mc',
        prompt: 'Solve the equation below in simplest radical form: <span class="math">3(x<sup>2</sup> + 6) = -63</span>',
        options: [
          { id: 'A', html: '<span class="math">&plusmn;' + rad(27) + 'i</span>' },
          { id: 'B', html: '<span class="math">&plusmn;3i' + rad(3) + '</span>' },
          { id: 'C', html: '<span class="math">&plusmn;9i' + rad(3) + '</span>' },
          { id: 'D', html: '<span class="math">&plusmn;3' + rad(3) + '</span>' },
          { id: 'E', html: 'None of these' }
        ],
        ans: ['B'],
        optionFeedback: {
          A: 'Not in simplest radical form: √27 = √(9·3) = 3√3.',
          B: 'Correct! x² + 6 = -21 → x² = -27 → x = ±√(-9·3) = ±3i√3.',
          C: 'You pulled out 9 instead of taking √9 = 3.',
          D: 'You dropped i when taking the square root of a negative number (-27).',
          E: 'Choice B is the exact simplified answer.'
        },
        explain: 'Divide by 3: x² + 6 = -21 → x² = -27 → x = ±√(-9·3) = ±3i√3.'
      },
      {
        num: 4, tier: 'Tier 3', section: 'sec1', multi: true, kind: 'mc', graphOptions: true,
        prompt: 'Which graph(s) below would have equations with: <strong>Feature #1: positive "a"</strong>, <strong>Feature #2: positive "c"</strong>, <strong>Feature #3: 2 real solutions</strong>? Select all that apply.',
        options: [
          { id: 'A', svg: { kind: 'parabola', a: 0.5, b: -3, c: 3, range: 5 } },
          { id: 'B', svg: { kind: 'parabola', a: -0.5, b: 3, c: -2, range: 5 } },
          { id: 'C', svg: { kind: 'parabola', a: 0.5, b: 3, c: 2.5, range: 5 } },
          { id: 'D', svg: { kind: 'parabola', a: 1, b: -2, c: 3, range: 5 } },
          { id: 'E', html: 'All of these' }
        ],
        ans: ['A', 'C'],
        optionFeedback: {
          A: 'Correct! Opens upward (a > 0), y-intercept above 0 (c > 0), and 2 x-intercepts (2 real solutions).',
          B: 'Graph B opens downward (a < 0) and has a negative y-intercept (c < 0).',
          C: 'Correct! Opens upward (a > 0), y-intercept above 0 (c > 0), and crosses the x-axis twice.',
          D: 'Graph D never crosses the x-axis (0 real solutions instead of 2).',
          E: 'Not all graphs match—B opens downward and D has 0 x-intercepts.'
        },
        explain: 'Both A and C open upward (a > 0), cross the y-axis above 0 (c > 0), and cross the x-axis twice (2 real solutions).'
      },
      {
        num: 5, tier: 'Tier 2', section: 'sec2', multi: true, kind: 'mc', graphOptions: true,
        prompt: 'Which graph(s) below would have an equation with a <strong>discriminant of zero</strong>? Select all that apply.',
        options: [
          { id: 'A', svg: { kind: 'parabola', a: 1, b: -6, c: 9, range: 5 } },
          { id: 'B', svg: { kind: 'parabola', a: -1, b: 2, c: 2, range: 5 } },
          { id: 'C', svg: { kind: 'parabola', a: 1, b: 2, c: 3, range: 5 } },
          { id: 'D', svg: { kind: 'parabola', a: -1, b: -4, c: -4, range: 5 } },
          { id: 'E', html: 'Cannot be determined without an equation.' }
        ],
        ans: ['A', 'D'],
        optionFeedback: {
          A: 'Correct! Vertex sits right on the x-axis (1 real solution), which means D = 0.',
          B: 'Graph B crosses the x-axis twice (2 real solutions → D > 0).',
          C: 'Graph C never touches the x-axis (0 real solutions → D < 0).',
          D: 'Correct! Touches the x-axis at exactly one point (1 real solution → D = 0).',
          E: 'You CAN determine the sign of D from the number of x-intercepts!'
        },
        explain: 'D = 0 means the vertex sits right on the x-axis (1 real solution). Both A and D touch the x-axis at just one point.'
      },
      {
        num: 6, tier: 'Tier 2', section: 'sec1', multi: true, kind: 'mc',
        prompt: 'Which of the equations below would result in a parabola with a vertex of <span class="math">(5, -2)</span>? Select all that apply.',
        options: [
          { id: 'A', html: '<span class="math">y = (x - 5)<sup>2</sup> - 2</span>' },
          { id: 'B', html: '<span class="math">y = (x - 3)(x - 7)</span>' },
          { id: 'C', html: '<span class="math">y = (x + 5)<sup>2</sup> - 2</span>' },
          { id: 'D', html: '<span class="math">y = 2x<sup>2</sup> - 20x + 48</span>' },
          { id: 'E', html: 'All of these' },
          { id: 'F', html: 'None of these' }
        ],
        ans: ['A', 'D'],
        optionFeedback: {
          A: 'Correct! Vertex form y = (x - 5)² - 2 directly has vertex (5, -2).',
          B: 'Midpoint of roots 3 and 7 is x = 5, but y = (5 - 3)(5 - 7) = (2)(-2) = -4, not -2.',
          C: 'Sign error on h: (x + 5)² - 2 has vertex (-5, -2), not (+5, -2).',
          D: 'Correct! x = 20/(2·2) = 5, and y = 2(25) - 100 + 48 = -2.',
          E: 'Incorrect—choices B and C do not have vertex (5, -2).',
          F: 'Both A and D have vertex (5, -2).'
        },
        explain: 'A is vertex form (5, -2). B has vertex (5, -4). C has vertex (-5, -2). D has x = 20/4 = 5 and y = 2(25) - 100 + 48 = -2.'
      },
      {
        num: 7, tier: 'Tier 2', section: 'sec1', multi: false, kind: 'mc',
        prompt: 'If a parabola has x-intercepts (real solutions) at <span class="math">x = -6</span> and <span class="math">x = 2</span>, which statement below is true?',
        options: [
          { id: 'A', html: 'The vertex must have two positive coordinates.' },
          { id: 'B', html: 'The axis of symmetry must be <span class="math">x = -2</span>.' },
          { id: 'C', html: 'The vertex must have a negative x-coordinate and a negative y-coordinate.' },
          { id: 'D', html: 'The axis of symmetry must be <span class="math">x = 4</span>.' },
          { id: 'E', html: 'None of these.' }
        ],
        ans: ['B'],
        optionFeedback: {
          A: 'The vertex x-coordinate is (-6 + 2)/2 = -2 (negative), so it cannot have two positive coordinates.',
          B: 'Correct! Midpoint of -6 and 2 is (-6 + 2)/2 = -2.',
          C: 'If the parabola opens downward, the vertex y-coordinate will be positive, not negative.',
          D: 'You computed half-distance (2 - (-6))/2 = 4 instead of averaging (-6 + 2)/2 = -2.',
          E: 'Choice B is always true.'
        },
        explain: 'Axis of symmetry is the midpoint of the roots: (-6 + 2) / 2 = -2.'
      },
      {
        num: 8, tier: 'Tier 2', section: 'sec1', multi: false, kind: 'mc',
        prompt: 'Rewrite the equation below in standard form: <span class="math">y - 6 = 3(2x + 1)<sup>2</sup> - 4</span>',
        options: [
          { id: 'A', html: '<span class="math">y = 12x<sup>2</sup> + 12x + 5</span>' },
          { id: 'B', html: '<span class="math">y = 12x<sup>2</sup> + 5</span>' },
          { id: 'C', html: '<span class="math">y = 12x<sup>2</sup> + 12x - 7</span>' },
          { id: 'D', html: '<span class="math">y = 6x<sup>2</sup> + 12x + 5</span>' },
          { id: 'E', html: '<span class="math">y = 3(2x + 1)<sup>2</sup> + 2</span>' }
        ],
        ans: ['A'],
        optionFeedback: {
          A: 'Correct! 3(4x² + 4x + 1) - 4 + 6 = 12x² + 12x + 3 + 2 = 12x² + 12x + 5.',
          B: 'You dropped the middle 12x term when squaring (2x + 1)².',
          C: 'Sign error moving -6 across the equals sign: you subtracted 6 (-1 - 6 = -7) instead of adding 6 (-1 + 6 = +5).',
          D: 'You forgot to square 2 in (2x)² = 4x² before multiplying by 3.',
          E: 'That is still vertex form—expand the square and collect like terms for standard form.'
        },
        explain: '(2x+1)² = 4x²+4x+1. Multiply by 3: 12x²+12x+3. Subtract 4: 12x²+12x-1. Add 6 to isolate y: y = 12x²+12x+5.'
      },
      {
        num: 9, tier: 'Tier 2', section: 'sec1', multi: false, kind: 'mc',
        prompt: 'Determine if <span class="math">y = -2x<sup>2</sup> + 10x + 7</span> has a maximum or minimum, then calculate its value.',
        options: [
          { id: 'A', html: 'Minimum, 2.5' },
          { id: 'B', html: 'Maximum, 2.5' },
          { id: 'C', html: 'Minimum, 19.5' },
          { id: 'D', html: 'Maximum, 19.5' },
          { id: 'E', html: 'Maximum, 7' }
        ],
        ans: ['D'],
        optionFeedback: {
          A: 'a = -2 < 0 means Maximum, and 2.5 is only the x-coordinate.',
          B: '2.5 is only WHERE the maximum occurs (x = -10/-4). Plug x = 2.5 back in to get the y-value!',
          C: '19.5 is the right value, but a = -2 < 0 opens downward (Maximum, not Minimum).',
          D: 'Correct! a = -2 < 0 → Maximum; x = 2.5; y = -2(6.25) + 10(2.5) + 7 = 19.5.',
          E: '7 is the y-intercept c at x = 0, not the maximum at x = 2.5.'
        },
        explain: 'a = -2 < 0 → Maximum. x = -10 / (2·-2) = 2.5. Plug x = 2.5 back in: y = 19.5.'
      },
      {
        num: 10, tier: 'Tier 1', section: 'sec2', multi: false, kind: 'mc',
        prompt: 'Solve the equation below by factoring: <span class="math">10x<sup>2</sup> + 11x - 6 = 0</span>',
        options: [
          { id: 'A', html: '-4 and 15' },
          { id: 'B', html: frac('-2', '5') + ' and ' + frac('3', '2') },
          { id: 'C', html: frac('-3', '2') + ' and ' + frac('2', '5') },
          { id: 'D', html: '-15 and 4' },
          { id: 'E', html: 'None of these' }
        ],
        ans: ['C'],
        optionFeedback: {
          A: '-4 and 15 are only the X-puzzle numbers (a·c = -60, b = 11)—finish factoring and solve for x.',
          B: 'You forgot to flip the signs when solving 2x + 3 = 0 and 5x - 2 = 0.',
          C: 'Correct! (2x + 3)(5x - 2) = 0 → x = -3/2 and x = 2/5.',
          D: 'Flipped X-puzzle numbers, not the roots of the equation.',
          E: 'Choice C lists the exact solutions.'
        },
        explain: 'a·c = -60, b = 11 → +15 and -4. Factoring gives (2x + 3)(5x - 2) = 0, so x = -3/2 and x = 2/5.'
      },
      {
        num: 11, tier: 'Tier 1', section: 'sec2', multi: false, kind: 'mc',
        prompt: 'Solve the equation below by completing the square: <span class="math">x<sup>2</sup> + 12x + 15 = 59</span>',
        options: [
          { id: 'A', html: '<span class="math">-6 + 4' + rad(5) + ' and -6 - 4' + rad(5) + '</span>' },
          { id: 'B', html: '-14 and 2' },
          { id: 'C', html: '<span class="math">-6 + 2' + rad(20) + ' and -6 - 2' + rad(20) + '</span>' },
          { id: 'D', html: '<span class="math">6 + 4' + rad(5) + ' and 6 - 4' + rad(5) + '</span>' }
        ],
        ans: ['A'],
        optionFeedback: {
          A: 'Correct! (x + 6)² = 44 + 36 = 80 → x = -6 ± √(16·5) = -6 ± 4√5.',
          B: 'You forgot to add (12/2)² = 36 to the right side? Actually √(44+36)=√80, whereas ±8 around -6 gives -14 and 2 (solving = 64 instead of 80).',
          C: '√20 is not simplified yet (√20 = 2√5, so 2·2√5 = 4√5).',
          D: 'Sign error moving +6 to the right side of x + 6 = ±4√5.'
        },
        explain: 'x² + 12x = 44. Add (12/2)² = 36 to both sides: (x + 6)² = 80 → x = -6 ± 4√5.'
      },
      {
        num: 12, tier: 'Tier 1', section: 'sec2', multi: false, kind: 'mc',
        prompt: 'Solve using the quadratic formula, rounded to the nearest hundredth (0.01): <span class="math">2x<sup>2</sup> - 7x + 1 = 0</span>',
        options: [
          { id: 'A', html: '-3.35 and -0.15' },
          { id: 'B', html: '0.15 and 3.35' },
          { id: 'C', html: '0.30 and 6.70' },
          { id: 'D', html: '0.14 and 3.36' }
        ],
        ans: ['B'],
        optionFeedback: {
          A: 'Sign error on -b: because b = -7, -b = +7, not -7.',
          B: 'Correct! x = (7 ± √41)/4 ≈ 0.15 and 3.35.',
          C: 'Denominator error: you divided by a = 2 instead of 2a = 4.',
          D: 'Check your discriminant or rounding: (7 - 6.403)/4 = 0.149 → 0.15 and (7 + 6.403)/4 = 3.351 → 3.35.'
        },
        explain: 'D = (-7)² - 4(2)(1) = 41. x = (7 ± √41)/4 ≈ 0.15 and 3.35.'
      },
      {
        num: 13, tier: 'Tier 2', section: 'sec2', multi: false, kind: 'mc',
        prompt: 'Calculate the discriminant of <span class="math">4x<sup>2</sup> + 6x + 2 = -7</span> and determine the number and type of solutions.',
        options: [
          { id: 'A', html: '180; 2 real solutions' },
          { id: 'B', html: '-108; 1 complex solution' },
          { id: 'C', html: '-108; 2 complex solutions' },
          { id: 'D', html: '4; 2 real solutions' },
          { id: 'E', html: '-44; 2 complex solutions' }
        ],
        ans: ['C'],
        optionFeedback: {
          A: 'You added +4ac (36 + 144 = 180) instead of subtracting -4ac.',
          B: 'Complex solutions always come in pairs (±), so D = -108 gives 2 complex solutions.',
          C: 'Correct! 4x² + 6x + 9 = 0 → D = 36 - 4(4)(9) = -108 → 2 complex solutions.',
          D: 'You used c = 2 without moving -7 to the left side first!',
          E: 'You subtracted 7 instead of adding 7 when moving -7 to the left side (2 - 7 = -5 vs 2 + 7 = 9).'
        },
        explain: 'Set = 0 first: 4x² + 6x + 9 = 0. D = (6)² - 4(4)(9) = 36 - 144 = -108 → 2 complex solutions.'
      },
      {
        num: 14, tier: 'Tier 1', section: 'sec2', multi: false, kind: 'mc',
        prompt: 'Solve using the quadratic formula in simplest radical form: <span class="math">3x<sup>2</sup> - 12x + 5 = 0</span>',
        options: [
          { id: 'A', html: frac('6 &plusmn; ' + rad(21), '3') },
          { id: 'B', html: frac('6 &plusmn; 2' + rad(21), '3') },
          { id: 'C', html: frac('-6 &plusmn; ' + rad(21), '3') },
          { id: 'D', html: frac('6 &plusmn; ' + rad(84), '3') },
          { id: 'E', html: 'None of these' }
        ],
        ans: ['A'],
        optionFeedback: {
          A: 'Correct! (12 ± 2√21)/6 divides cleanly by 2 → (6 ± √21)/3.',
          B: 'Triangle Rule reminder: divide ALL three outside numbers (12, 2, and 6) by 2, not just 12 and 6.',
          C: 'Sign error on -b: b = -12 gives -b = +12, not -12.',
          D: 'Simplify √84 = 2√21 before reducing.',
          E: 'Choice A is the exact simplified answer.'
        },
        explain: 'D = 144 - 60 = 84 = 4·21 → √84 = 2√21. x = (12 ± 2√21)/6 = (6 ± √21)/3.'
      },
      {
        num: 15, tier: 'Tier 1', section: 'sec3', multi: false, kind: 'mc', graphOptions: true,
        prompt: 'Which is the graph of <span class="math">f(x) = x<sup>2</sup> - 6x + 7</span>?',
        options: [
          { id: 'A', svg: { kind: 'parabola', a: -1, b: 6, c: -7, range: 6 } },
          { id: 'B', svg: { kind: 'parabola', a: 1, b: 6, c: 7, range: 6 } },
          { id: 'C', svg: { kind: 'parabola', a: 1, b: -6, c: 7, range: 6 } },
          { id: 'D', svg: { kind: 'parabola', a: 1, b: -6, c: 11, range: 6 } }
        ],
        ans: ['C'],
        optionFeedback: {
          A: 'a = +1 opens upward, not downward.',
          B: 'Sign error on vertex x: x = -(-6)/2 = +3, not -3.',
          C: 'Correct! Vertex (3, -2), opens upward, y-intercept (0, 7).',
          D: 'Check y at x = 3: 9 - 18 + 7 = -2, not +2.'
        },
        explain: 'Vertex x = 6/2 = 3, y = 9 - 18 + 7 = -2, opens upward → Graph C.'
      },
      {
        num: 16, tier: 'Tier 1', section: 'sec3', multi: false, kind: 'mc', graphOptions: true,
        prompt: 'Which graph represents <span class="math">y &ge; x<sup>2</sup> + 2x - 3</span>?',
        options: [
          { id: 'A', svg: { kind: 'parabola', a: 1, b: 2, c: -3, range: 5, dashed: true, shade: 'inside' } },
          { id: 'B', svg: { kind: 'parabola', a: 1, b: 2, c: -3, range: 5, dashed: false, shade: 'outside' } },
          { id: 'C', svg: { kind: 'parabola', a: 1, b: 2, c: -3, range: 5, dashed: false, shade: 'inside' } },
          { id: 'D', svg: { kind: 'parabola', a: 1, b: -2, c: -3, range: 5, dashed: false, shade: 'inside' } }
        ],
        ans: ['C'],
        optionFeedback: {
          A: '≥ includes the equal bar, so the boundary must be SOLID, not dashed.',
          B: 'Test (0, 0): 0 ≥ -3 is TRUE, and (0, 0) lies inside the curve, so shade Inside.',
          C: 'Correct! Vertex (-1, -4), SOLID line (≥), and (0, 0) satisfies 0 ≥ -3 → shade Inside.',
          D: 'Wrong vertex x-coordinate: x = -2/2 = -1, not +1.'
        },
        explain: 'Vertex (-1, -4). Symbol ≥ means SOLID boundary. Test (0, 0): 0 ≥ -3 is TRUE → shade Inside.'
      },
      {
        num: 17, tier: 'Tier 1', section: 'sec2', kind: 'cubic_factor',
        prompt: 'Write the fully factored version of the polynomial below: <span class="math">16x<sup>3</sup> - 4x<sup>2</sup> - 12x</span>',
        coeffs: [16, -4, -12, 0],
        ansDisplay: '4x(4x + 3)(x - 1)',
        explain: 'Pull out the biggest number and x shared by every term (4x): 4x(4x² - x - 3). Then factor the inside part: 4x(4x + 3)(x - 1).'
      },
      {
        num: 18, tier: 'Tier 1', section: 'sec3', kind: 'graph_eq',
        prompt: 'Graph the quadratic equation <span class="math">f(x) = -2(x - 2)<sup>2</sup> + 5</span>. Complete the vertex-centered 5-point table (place the VERTEX in the center) and plot all 5 points.',
        a: -2, b: 8, c: -3, h: 2, k: 5,
        pts: [[0,-3],[1,3],[2,5],[3,3],[4,-3]],
        explain: 'Center vertex (2, 5); table points (0,-3), (1,3), (2,5), (3,3), (4,-3); opens downward.'
      },
      {
        num: 19, tier: 'Tier 1', section: 'sec3', kind: 'graph_eq',
        prompt: 'Graph the quadratic equation <span class="math">f(x) = 2x<sup>2</sup> + 8x + 5</span>. Complete the vertex-centered 5-point table (place the VERTEX in the center) and plot all 5 points.',
        a: 2, b: 8, c: 5, h: -2, k: -3,
        pts: [[-4,5],[-3,-1],[-2,-3],[-1,-1],[0,5]],
        explain: 'Vertex x = -8/4 = -2, y = 2(4) - 16 + 5 = -3 → (-2, -3). Symmetrical points: (-4,5), (-3,-1), (-2,-3), (-1,-1), (0,5).'
      },
      {
        num: 20, tier: 'Tier 1', section: 'sec3', kind: 'graph_ineq',
        prompt: 'Graph the quadratic inequality <span class="math">y &lt; -x<sup>2</sup> - 2x + 3</span>. Provide a vertex-centered 5-point table, plot 5 points, select SOLID/DASHED, test (0, 0), and shade.',
        a: -1, b: -2, c: 3, h: -1, k: 4,
        pts: [[-3,0],[-2,3],[-1,4],[0,3],[1,0]],
        ansLine: 'DASHED', ansTest: 'TRUE', ansShade: 'Inside',
        explain: 'Vertex (-1, 4); points (-3,0),(-2,3),(-1,4),(0,3),(1,0); DASHED (<); test (0,0): 0 < 3 is TRUE → shade Inside.'
      }
    ]
  },

  // Practice Test B (Wholesale from attached Mod 3 applet + per-choice error pointers)
  testB: {
    id: 'testB',
    title: 'Practice Test B',
    subtitle: '20 new questions · Second full practice test.',
    items: [
      {
        num: 1, tier: 'Tier 3', section: 'sec1', multi: true, kind: 'mc',
        prompt: 'Which of the following equations will have a <strong>minimum AND 2 real solutions (x-intercepts)</strong>? Select all that apply.',
        options: [
          { id: 'A', html: '<span class="math">y = 4(x + 5)<sup>2</sup> - 9</span>' },
          { id: 'B', html: '<span class="math">y = -3(x - 2)<sup>2</sup> + 12</span>' },
          { id: 'C', html: '<span class="math">y = 2(x - 6)<sup>2</sup> + 3</span>' },
          { id: 'D', html: '<span class="math">y = (x - 4)<sup>2</sup> - 1</span>' },
          { id: 'E', html: 'None of these' }
        ],
        ans: ['A', 'D'],
        optionFeedback: {
          A: 'Correct! a = 4 > 0 gives a minimum, and vertex (-5, -9) is below the x-axis so it crosses twice.',
          B: 'a = -3 < 0 opens downward, giving a MAXIMUM instead of a minimum.',
          C: 'a = 2 > 0 opens upward from vertex (6, +3), staying above the x-axis with 0 real solutions.',
          D: 'Correct! a = 1 > 0 gives a minimum and vertex y = -1 < 0 gives 2 x-intercepts.',
          E: 'Both A and D have a minimum and 2 real solutions.'
        },
        explain: 'Minimum requires a > 0 (eliminates B). Two real solutions when opening up requires vertex k < 0: A has k = -9 and D has k = -1.'
      },
      {
        num: 2, tier: 'Tier 2', section: 'sec1', multi: false, kind: 'mc',
        prompt: 'Given <span class="math">f(x) = 2x<sup>2</sup> - x - 3</span>, find the average rate of change for the interval <span class="math">[-1, 4]</span>.',
        options: [
          { id: 'A', html: '5' },
          { id: 'B', html: '-5' },
          { id: 'C', html: frac('1', '5') },
          { id: 'D', html: frac('25', '3') },
          { id: 'E', html: 'None of these' }
        ],
        ans: ['A'],
        optionFeedback: {
          A: 'Correct! f(-1) = 2(1) - (-1) - 3 = 0, f(4) = 32 - 4 - 3 = 25, and (25 - 0)/(4 - (-1)) = 25/5 = 5.',
          B: 'Sign error in slope subtraction: (0 - 25)/5 = -5 reverses the order of numerator vs denominator.',
          C: 'You inverted Δx/Δy = 5/25 instead of Δy/Δx = 25/5.',
          D: 'Denominator error: 4 - (-1) = 5, not 3.',
          E: 'Choice A (5) is the exact value.'
        },
        explain: 'f(-1) = 0, f(4) = 25. AROC = (25 - 0) / (4 - (-1)) = 25 / 5 = 5.'
      },
      {
        num: 3, tier: 'Tier 3', section: 'sec2', multi: false, kind: 'mc',
        prompt: 'Solve the equation below in simplest radical form: <span class="math">5(x<sup>2</sup> + 4) = -180</span>',
        options: [
          { id: 'A', html: '<span class="math">&plusmn;' + rad(40) + 'i</span>' },
          { id: 'B', html: '<span class="math">&plusmn;4i' + rad(10) + '</span>' },
          { id: 'C', html: '<span class="math">&plusmn;2i' + rad(10) + '</span>' },
          { id: 'D', html: '<span class="math">&plusmn;2' + rad(10) + '</span>' },
          { id: 'E', html: 'None of these' }
        ],
        ans: ['C'],
        optionFeedback: {
          A: 'Simplify √40 = √(4·10) = 2√10.',
          B: 'You pulled out 4 without taking its square root (√4 = 2).',
          C: 'Correct! x² + 4 = -36 → x² = -40 → x = ±2i√10.',
          D: 'Missing i—the square root of negative 40 requires i.',
          E: 'Choice C is the exact answer.'
        },
        explain: 'Divide by 5: x² + 4 = -36 → x² = -40 → x = ±√(-4·10) = ±2i√10.'
      },
      {
        num: 4, tier: 'Tier 3', section: 'sec1', multi: true, kind: 'mc', graphOptions: true,
        prompt: 'Which graph(s) below would have equations with: <strong>Feature #1: negative "a"</strong>, <strong>Feature #2: negative "c"</strong>, <strong>Feature #3: 2 real solutions</strong>? Select all that apply.',
        options: [
          { id: 'A', svg: { kind: 'parabola', a: -0.5, b: 3, c: -2.5, range: 5 } },
          { id: 'B', svg: { kind: 'parabola', a: -0.5, b: -3, c: -2.5, range: 5 } },
          { id: 'C', svg: { kind: 'parabola', a: -1, b: 2, c: 2, range: 5 } },
          { id: 'D', svg: { kind: 'parabola', a: 0.5, b: -2, c: -1, range: 5 } },
          { id: 'E', html: 'All of these' }
        ],
        ans: ['A', 'B'],
        optionFeedback: {
          A: 'Correct! Opens downward (a < 0), y-intercept below 0 (c < 0), and crosses the x-axis twice.',
          B: 'Correct! Opens downward (a < 0), y-intercept below 0 (c < 0), and 2 x-intercepts.',
          C: 'Graph C crosses the y-axis ABOVE 0 (c > 0), failing negative c.',
          D: 'Graph D opens upward (a > 0), failing negative a.',
          E: 'Only A and B satisfy all three features.'
        },
        explain: 'A and B both open downward (a < 0), cross the y-axis below 0 (c < 0), and cross the x-axis twice.'
      },
      {
        num: 5, tier: 'Tier 2', section: 'sec2', multi: true, kind: 'mc', graphOptions: true,
        prompt: 'Which graph(s) below would have an equation with a <strong>discriminant of zero</strong>? Select all that apply.',
        options: [
          { id: 'A', svg: { kind: 'parabola', a: 1, b: 0, c: 2, range: 5 } },
          { id: 'B', svg: { kind: 'parabola', a: 1, b: 6, c: 9, range: 5 } },
          { id: 'C', svg: { kind: 'parabola', a: -1, b: 2, c: -1, range: 5 } },
          { id: 'D', svg: { kind: 'parabola', a: -1, b: -2, c: 3, range: 5 } },
          { id: 'E', html: 'Cannot be determined without an equation.' }
        ],
        ans: ['B', 'C'],
        optionFeedback: {
          A: 'Graph A has 0 x-intercepts, which means D < 0.',
          B: 'Correct! Touches the x-axis at 1 point (-3, 0), so D = 0.',
          C: 'Correct! Touches the x-axis at 1 point (1, 0), so D = 0.',
          D: 'Graph D crosses the x-axis twice (D > 0).',
          E: 'Counting x-intercepts determines whether D > 0, D = 0, or D < 0.'
        },
        explain: 'D = 0 corresponds to a vertex touching the x-axis at exactly one point (B and C).'
      },
      {
        num: 6, tier: 'Tier 2', section: 'sec1', multi: true, kind: 'mc',
        prompt: 'Which of the equations below would result in a parabola with a vertex of <span class="math">(-2, -6)</span>? Select all that apply.',
        options: [
          { id: 'A', html: '<span class="math">y = (x + 2)<sup>2</sup> - 6</span>' },
          { id: 'B', html: '<span class="math">y = (x + 5)(x - 1)</span>' },
          { id: 'C', html: '<span class="math">y = 3x<sup>2</sup> + 12x + 6</span>' },
          { id: 'D', html: '<span class="math">y = (x - 2)<sup>2</sup> - 6</span>' },
          { id: 'E', html: 'All of these' },
          { id: 'F', html: 'None of these' }
        ],
        ans: ['A', 'C'],
        optionFeedback: {
          A: 'Correct! (x + 2)² - 6 directly gives vertex (-2, -6).',
          B: 'Axis is x = (-5 + 1)/2 = -2, but y = (-2 + 5)(-2 - 1) = (3)(-3) = -9, not -6.',
          C: 'Correct! x = -12/6 = -2, and y = 3(4) - 24 + 6 = -6.',
          D: 'Sign error on h: (x - 2)² - 6 has vertex (+2, -6), not (-2, -6).',
          E: 'B has vertex (-2, -9) and D has vertex (2, -6).',
          F: 'Both A and C have vertex (-2, -6).'
        },
        explain: 'A is vertex form (-2, -6). C has x = -12/6 = -2 and y = 3(4) - 24 + 6 = -6.'
      },
      {
        num: 7, tier: 'Tier 2', section: 'sec1', multi: false, kind: 'mc',
        prompt: 'If a parabola has x-intercepts (real solutions) at <span class="math">x = -1</span> and <span class="math">x = 9</span>, which statement below is true?',
        options: [
          { id: 'A', html: 'The vertex must have two positive coordinates.' },
          { id: 'B', html: 'The axis of symmetry must be <span class="math">x = 4</span>.' },
          { id: 'C', html: 'The vertex must have a positive x-coordinate and a negative y-coordinate.' },
          { id: 'D', html: 'The axis of symmetry must be <span class="math">x = 5</span>.' },
          { id: 'E', html: 'None of these.' }
        ],
        ans: ['B'],
        optionFeedback: {
          A: 'If the parabola opens upward, the vertex y-coordinate is negative, so both coordinates are not guaranteed positive.',
          B: 'Correct! Midpoint of -1 and 9 is (-1 + 9)/2 = 4.',
          C: 'If the parabola opens downward, the vertex y-coordinate is positive.',
          D: 'You used half-distance (9 - (-1))/2 = 5 instead of the midpoint (-1 + 9)/2 = 4.',
          E: 'Choice B is always true.'
        },
        explain: 'Axis of symmetry is the midpoint of the solutions: (-1 + 9) / 2 = 4.'
      },
      {
        num: 8, tier: 'Tier 2', section: 'sec1', multi: false, kind: 'mc',
        prompt: 'Rewrite the equation below in standard form: <span class="math">y + 7 = 2(3x - 4)<sup>2</sup> - 5</span>',
        options: [
          { id: 'A', html: '<span class="math">y = 18x<sup>2</sup> - 48x + 20</span>' },
          { id: 'B', html: '<span class="math">y = 18x<sup>2</sup> - 48x + 34</span>' },
          { id: 'C', html: '<span class="math">y = 18x<sup>2</sup> + 20</span>' },
          { id: 'D', html: '<span class="math">y = 9x<sup>2</sup> - 24x + 20</span>' },
          { id: 'E', html: '<span class="math">y = 2(3x - 4)<sup>2</sup> - 12</span>' }
        ],
        ans: ['A'],
        optionFeedback: {
          A: 'Correct! 2(9x² - 24x + 16) - 5 - 7 = 18x² - 48x + 32 - 12 = 18x² - 48x + 20.',
          B: 'Sign error moving +7: you added 7 (27 + 7 = 34) instead of subtracting 7 (27 - 7 = 20).',
          C: 'You dropped the -48x middle term when expanding (3x - 4)².',
          D: 'You forgot to multiply 9x² - 24x by the leading 2.',
          E: 'That is vertex form—expand and simplify to standard form.'
        },
        explain: '(3x-4)² = 9x²-24x+16. Multiply by 2: 18x²-48x+32. Subtract 5 and 7 → y = 18x² - 48x + 20.'
      },
      {
        num: 9, tier: 'Tier 2', section: 'sec1', multi: false, kind: 'mc',
        prompt: 'Determine if <span class="math">y = 2x<sup>2</sup> + 10x + 3</span> has a maximum or minimum, then calculate its value.',
        options: [
          { id: 'A', html: 'Minimum, -2.5' },
          { id: 'B', html: 'Maximum, -2.5' },
          { id: 'C', html: 'Minimum, -9.5' },
          { id: 'D', html: 'Maximum, -9.5' },
          { id: 'E', html: 'Minimum, 3' }
        ],
        ans: ['C'],
        optionFeedback: {
          A: '-2.5 is only the x-coordinate! Plug x = -2.5 back into y to get the minimum value.',
          B: 'a = 2 > 0 gives a Minimum, and -2.5 is x rather than y.',
          C: 'Correct! a = 2 > 0 → Minimum; x = -10/4 = -2.5; y = 2(6.25) - 25 + 3 = -9.5.',
          D: 'Value -9.5 is correct, but a = 2 > 0 opens upward (Minimum).',
          E: '3 is the y-intercept at x = 0, not the minimum value.'
        },
        explain: 'a = 2 > 0 → Minimum. x = -10/4 = -2.5. y = 2(6.25) + 10(-2.5) + 3 = -9.5.'
      },
      {
        num: 10, tier: 'Tier 1', section: 'sec2', multi: false, kind: 'mc',
        prompt: 'Solve the equation below by factoring: <span class="math">15x<sup>2</sup> - 19x + 6 = 0</span>',
        options: [
          { id: 'A', html: '-10 and -9' },
          { id: 'B', html: frac('3', '5') + ' and ' + frac('2', '3') },
          { id: 'C', html: frac('-3', '5') + ' and ' + frac('-2', '3') },
          { id: 'D', html: frac('5', '3') + ' and ' + frac('3', '2') },
          { id: 'E', html: 'None of these' }
        ],
        ans: ['B'],
        optionFeedback: {
          A: '-10 and -9 are only the X-puzzle numbers for a·c = 90 and b = -19; finish factoring and solve for x.',
          B: 'Correct! (5x - 3)(3x - 2) = 0 → x = 3/5 and x = 2/3.',
          C: 'Sign error when solving 5x - 3 = 0 and 3x - 2 = 0.',
          D: 'Inverted fractions when solving 5x - 3 = 0 (divide by 5, not 3).',
          E: 'Choice B is correct.'
        },
        explain: 'a·c = 90, b = -19 → -10 and -9. Factoring gives (5x - 3)(3x - 2) = 0 → x = 3/5 and x = 2/3.'
      },
      {
        num: 11, tier: 'Tier 1', section: 'sec2', multi: false, kind: 'mc',
        prompt: 'Solve the equation below by completing the square: <span class="math">x<sup>2</sup> - 18x + 17 = 64</span>',
        options: [
          { id: 'A', html: '<span class="math">9 + 8' + rad(2) + ' and 9 - 8' + rad(2) + '</span>' },
          { id: 'B', html: '<span class="math">-9 + 8' + rad(2) + ' and -9 - 8' + rad(2) + '</span>' },
          { id: 'C', html: '<span class="math">9 + 4' + rad(8) + ' and 9 - 4' + rad(8) + '</span>' },
          { id: 'D', html: '1 and 17' }
        ],
        ans: ['A'],
        optionFeedback: {
          A: 'Correct! x² - 18x = 47 → add 81 to both sides: (x - 9)² = 128 → x = 9 ± 8√2.',
          B: 'Sign error moving -9 from (x - 9) = ±8√2.',
          C: '√8 is not simplified yet (√8 = 2√2, so 4·2√2 = 8√2).',
          D: 'You took √64 = ±8 without subtracting 17 and adding 81 to the right side.'
        },
        explain: 'x² - 18x = 47. Add (-9)² = 81 to both sides: (x - 9)² = 128 → x = 9 ± 8√2.'
      },
      {
        num: 12, tier: 'Tier 1', section: 'sec2', multi: false, kind: 'mc',
        prompt: 'Solve using the quadratic formula, rounded to the nearest hundredth (0.01): <span class="math">4x<sup>2</sup> + 3x - 5 = 0</span>',
        options: [
          { id: 'A', html: '-0.80 and 1.55' },
          { id: 'B', html: '-1.55 and 0.80' },
          { id: 'C', html: '-1.56 and 0.81' },
          { id: 'D', html: '-3.11 and 1.61' }
        ],
        ans: ['B'],
        optionFeedback: {
          A: 'Sign error on -b: b = +3 means -b = -3, not +3.',
          B: 'Correct! (-3 ± √89)/8 ≈ -1.55 and 0.80.',
          C: 'Check rounding: -1.554 rounds to -1.55 and 0.804 rounds to 0.80.',
          D: 'You divided by a = 4 instead of 2a = 8.'
        },
        explain: 'D = 9 - 4(4)(-5) = 89. x = (-3 ± √89)/8 ≈ -1.55 and 0.80.'
      },
      {
        num: 13, tier: 'Tier 2', section: 'sec2', multi: false, kind: 'mc',
        prompt: 'Calculate the discriminant of <span class="math">2x<sup>2</sup> - 8x + 5 = -11</span> and determine the number and type of solutions.',
        options: [
          { id: 'A', html: '112; 2 real solutions' },
          { id: 'B', html: '-64; 1 complex solution' },
          { id: 'C', html: '-64; 2 complex solutions' },
          { id: 'D', html: '192; 2 real solutions' },
          { id: 'E', html: '24; 2 real solutions' }
        ],
        ans: ['C'],
        optionFeedback: {
          A: 'You forgot to move -11 to the left side and subtracted 5 instead? Wait: 64 - 4(2)(-6) = 112 comes from subtracting 11 (5 - 11 = -6) instead of adding 11.',
          B: 'Complex solutions always come in pairs (±), so D = -64 gives 2 complex solutions.',
          C: 'Correct! 2x² - 8x + 16 = 0 → D = 64 - 4(2)(16) = -64 → 2 complex solutions.',
          D: 'You added +4ac (64 + 128 = 192) instead of subtracting -4ac.',
          E: 'You used c = 5 directly without moving -11 to make the equation equal 0.'
        },
        explain: 'Set = 0 first: 2x² - 8x + 16 = 0. D = (-8)² - 4(2)(16) = 64 - 128 = -64 → 2 complex solutions.'
      },
      {
        num: 14, tier: 'Tier 1', section: 'sec2', multi: false, kind: 'mc',
        prompt: 'Solve using the quadratic formula in simplest radical form: <span class="math">4x<sup>2</sup> + 8x - 3 = 0</span>',
        options: [
          { id: 'A', html: frac('-2 &plusmn; ' + rad(7), '2') },
          { id: 'B', html: frac('-2 &plusmn; 2' + rad(7), '2') },
          { id: 'C', html: frac('2 &plusmn; ' + rad(7), '2') },
          { id: 'D', html: frac('-8 &plusmn; ' + rad(112), '8') },
          { id: 'E', html: 'None of these' }
        ],
        ans: ['A'],
        optionFeedback: {
          A: 'Correct! (-8 ± 4√7)/8 divides all three outside numbers by 4 → (-2 ± √7)/2.',
          B: 'You divided -8 and 8 by 4, but divided 4 in 4√7 by 2 instead of 4.',
          C: 'Sign error on -b: b = +8 gives -b = -8.',
          D: 'Simplify √112 = 4√7 and reduce by 4.',
          E: 'Choice A is correct.'
        },
        explain: 'D = 64 - 4(4)(-3) = 112 = 16·7 → √112 = 4√7. x = (-8 ± 4√7)/8 = (-2 ± √7)/2.'
      },
      {
        num: 15, tier: 'Tier 1', section: 'sec3', multi: false, kind: 'mc', graphOptions: true,
        prompt: 'Which is the graph of <span class="math">f(x) = -x<sup>2</sup> + 4x - 1</span>?',
        options: [
          { id: 'A', svg: { kind: 'parabola', a: -1, b: -4, c: -1, range: 5 } },
          { id: 'B', svg: { kind: 'parabola', a: -1, b: 4, c: -1, range: 5 } },
          { id: 'C', svg: { kind: 'parabola', a: 1, b: -4, c: 1, range: 5 } },
          { id: 'D', svg: { kind: 'parabola', a: -1, b: 4, c: -5, range: 5 } }
        ],
        ans: ['B'],
        optionFeedback: {
          A: 'Sign error on vertex x: -4/(2·-1) = +2, not -2.',
          B: 'Correct! Vertex (2, 3), opens downward, y-intercept (0, -1).',
          C: 'a = -1 opens downward, not upward.',
          D: 'Check y at x = 2: -(2)² + 4(2) - 1 = -4 + 8 - 1 = +3, not -1.'
        },
        explain: 'Vertex x = -4/(2·-1) = 2, y = -4 + 8 - 1 = 3, opens downward → Graph B.'
      },
      {
        num: 16, tier: 'Tier 1', section: 'sec3', multi: false, kind: 'mc', graphOptions: true,
        prompt: 'Which graph represents <span class="math">y &le; -x<sup>2</sup> - 4x - 1</span>?',
        options: [
          { id: 'A', svg: { kind: 'parabola', a: -1, b: -4, c: -1, range: 5, dashed: true, shade: 'inside' } },
          { id: 'B', svg: { kind: 'parabola', a: -1, b: -4, c: -1, range: 5, dashed: false, shade: 'inside' } },
          { id: 'C', svg: { kind: 'parabola', a: -1, b: -4, c: -1, range: 5, dashed: false, shade: 'outside' } },
          { id: 'D', svg: { kind: 'parabola', a: -1, b: 4, c: -1, range: 5, dashed: false, shade: 'inside' } }
        ],
        ans: ['B'],
        optionFeedback: {
          A: '≤ includes the equal bar, so use a SOLID boundary.',
          B: 'Correct! Vertex (-2, 3), SOLID boundary, and (0, 0) gives 0 ≤ -1 (FALSE) → shade Inside.',
          C: '0 ≤ -1 is FALSE, so shade the side opposite (0, 0), which is Inside.',
          D: 'Wrong vertex x: x = -(-4)/(2·-1) = -2, not +2.'
        },
        explain: 'Vertex (-2, 3). Symbol ≤ means SOLID. Test (0, 0): 0 ≤ -1 is FALSE → shade Inside.'
      },
      {
        num: 17, tier: 'Tier 1', section: 'sec2', kind: 'cubic_factor',
        prompt: 'Write the fully factored version of the polynomial below: <span class="math">18x<sup>3</sup> + 3x<sup>2</sup> - 36x</span>',
        coeffs: [18, 3, -36, 0],
        ansDisplay: '3x(2x + 3)(3x - 4)',
        explain: 'Pull out the biggest number and x shared by every term (3x): 3x(6x² + x - 12). Then factor the inside part: 3x(2x + 3)(3x - 4).'
      },
      {
        num: 18, tier: 'Tier 1', section: 'sec3', kind: 'graph_eq',
        prompt: 'Graph the quadratic equation <span class="math">f(x) = 2(x + 1)<sup>2</sup> - 4</span>. Complete the vertex-centered 5-point table (place the VERTEX in the center) and plot all 5 points.',
        a: 2, b: 4, c: -2, h: -1, k: -4,
        pts: [[-3,4],[-2,-2],[-1,-4],[0,-2],[1,4]],
        explain: 'Center vertex (-1, -4); points (-3,4), (-2,-2), (-1,-4), (0,-2), (1,4); opens upward.'
      },
      {
        num: 19, tier: 'Tier 1', section: 'sec3', kind: 'graph_eq',
        prompt: 'Graph the quadratic equation <span class="math">f(x) = -x<sup>2</sup> + 6x - 5</span>. Complete the vertex-centered 5-point table (place the VERTEX in the center) and plot all 5 points.',
        a: -1, b: 6, c: -5, h: 3, k: 4,
        pts: [[1,0],[2,3],[3,4],[4,3],[5,0]],
        explain: 'Vertex x = -6/(2·-1) = 3, y = -9 + 18 - 5 = 4 → (3, 4). Symmetrical points: (1,0), (2,3), (3,4), (4,3), (5,0).'
      },
      {
        num: 20, tier: 'Tier 1', section: 'sec3', kind: 'graph_ineq',
        prompt: 'Graph the quadratic inequality <span class="math">y &gt; x<sup>2</sup> - 4x + 2</span>. Provide a vertex-centered 5-point table, plot 5 points, select SOLID/DASHED, test (0, 0), and shade.',
        a: 1, b: -4, c: 2, h: 2, k: -2,
        pts: [[0,2],[1,-1],[2,-2],[3,-1],[4,2]],
        ansLine: 'DASHED', ansTest: 'FALSE', ansShade: 'Inside',
        explain: 'Vertex (2, -2); points (0,2),(1,-1),(2,-2),(3,-1),(4,2); DASHED (>); test (0,0): 0 > 2 is FALSE → shade Inside.'
      }
    ]
  }
};
