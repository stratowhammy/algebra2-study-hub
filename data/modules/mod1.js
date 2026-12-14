// Module 1: Relations and Functions
// 100% original questions modeled on Mod 1 skills (ZERO verbatim overlap with Algebra 2 - Mod 1.pdf)
// Every MC / multi-select item includes error-derived distractors and prepared optionFeedback pointers.

const frac = (n, d) => `<span class="frac"><span>${n}</span><span>${d}</span></span>`;

export const MOD1 = {
  id: 'mod1',
  number: 1,
  title: 'Module 1: Relations & Functions',
  shortTitle: 'Relations & Functions',
  subtitle: 'Linear vs. nonlinear, intercepts, discrete/continuous, domain & range, extrema, symmetry, end behavior, transformations, piecewise & inequalities.',
  topTraps: [
    { title: 'x- vs. y-Intercepts', desc: 'x-intercept is (a, 0) where y = 0; y-intercept is (0, b) where x = 0.' },
    { title: 'Domain vs. Range', desc: 'Domain is x-values (left to right); Range is y-values (bottom to top).' },
    { title: 'Inside vs. Outside Shifts', desc: 'y = |x - h| + k moves RIGHT by h (sign flips!) and UP by k.' },
    { title: 'Even vs. Odd Symmetry', desc: 'Even mirrors across the y-axis; Odd rotates 180° around (0, 0).' },
    { title: 'Piecewise Dots & Inequalities', desc: 'Use closed dot/solid line for ≤, ≥ and open dot/dashed line for <, >.' }
  ],
  checklistItems: [
    'Tell linear (degree 1 in x and y) apart from nonlinear (x², √x, |x|)',
    'Write Domain (x) and Range (y) in both set-builder and interval notation',
    'Read relative maxima, relative minima, and end behavior arrows correctly',
    'Apply shifts, reflections, and vertical stretches to parent functions',
    'Match open/closed dots on piecewise graphs and shade linear inequalities'
  ],
  sections: [
    {
      id: 'sec1',
      title: '01 · Linearity, Intercepts & Domain/Range',
      subtitle: 'Classify relations, interpret intercepts in context, and read domain & range.',
      concepts: [
        { id: 'c1_lin', label: '1. Linear vs. Nonlinear', manipId: 'm1_linear', qIds: ['m1p1_1', 'm1p1_2', 'm1p1_3'] },
        { id: 'c1_int', label: '2. Context Intercepts', manipId: 'm1_intercepts', qIds: ['m1p1_4', 'm1p1_5'] },
        { id: 'c1_dom', label: '3. Discrete & Domain/Range', manipId: 'm1_domrange', qIds: ['m1p1_6', 'm1p1_7', 'm1p1_8'] }
      ],
      practice: [
        {
          id: 'm1p1_1', tag: 'Classify Relations',
          prompt: 'Classify each equation as <strong>Linear</strong> or <strong>Nonlinear</strong>.',
          type: 'multi_input',
          fields: [
            { key: 'e1', label: '4x - 7y = 21', kind: 'select', options: ['', 'Linear', 'Nonlinear'], ans: 'Linear' },
            { key: 'e2', label: 'f(x) = 5x² - 3', kind: 'select', options: ['', 'Linear', 'Nonlinear'], ans: 'Nonlinear' },
            { key: 'e3', label: 'y = 2 + √(9x)', kind: 'select', options: ['', 'Linear', 'Nonlinear'], ans: 'Nonlinear' }
          ],
          hint: 'Linear equations have x and y only to the 1st power (no x², √x, or x in a denominator).',
          explain: '4x - 7y = 21 is linear; x² and √(9x) make the other two nonlinear.'
        },
        {
          id: 'm1p1_2', tag: 'Table Rate Check',
          prompt: 'For points <span class="math">(0, 5), (2, 11), (4, 17), (6, 23)</span>, find the constant slope and decide if the relation is linear.',
          type: 'multi_input',
          fields: [
            { key: 'slope', label: 'Slope Δy/Δx', placeholder: '3', ans: 3 },
            { key: 'kind', label: 'Type', kind: 'select', options: ['', 'Linear', 'Nonlinear'], ans: 'Linear' }
          ],
          hint: 'Δy = +6 whenever Δx = +2, so Δy/Δx = 6/2.',
          explain: 'Constant slope = 3 means the relation is Linear.'
        },
        {
          id: 'm1p1_3', tag: 'Spot Nonlinear Equations',
          prompt: 'Which feature makes <span class="math">y = 8 - 3/x</span> nonlinear?',
          type: 'multi_input',
          fields: [
            { key: 'reason', label: 'Reason', kind: 'select', options: ['', 'Variable x is in the denominator', 'Constant 8 is positive', 'Coefficient -3 is negative'], ans: 'Variable x is in the denominator' }
          ],
          hint: 'A linear function can be written as y = mx + b.',
          explain: 'Dividing by x (x⁻¹) makes the graph a hyperbola, which is nonlinear.'
        },
        {
          id: 'm1p1_4', tag: 'Context Intercepts (Table)',
          prompt: 'A 60-gallon rainwater barrel drains steadily: Day 0 = 60 gal, Day 2 = 40 gal, Day 4 = 20 gal, Day 6 = 0 gal. Enter the x-intercept and y-intercept.',
          type: 'multi_input',
          fields: [
            { key: 'xint_x', label: 'x-int x', placeholder: 'x', ans: 6 },
            { key: 'xint_y', label: 'x-int y', placeholder: 'y', ans: 0 },
            { key: 'yint_x', label: 'y-int x', placeholder: 'x', ans: 0 },
            { key: 'yint_y', label: 'y-int y', placeholder: 'y', ans: 60 }
          ],
          hint: 'x-intercept is where Amount = 0; y-intercept is where Day = 0.',
          explain: 'x-intercept (6, 0) means 6 days to empty; y-intercept (0, 60) means 60 gallons initially.'
        },
        {
          id: 'm1p1_5', tag: 'Interpreting Intercepts',
          prompt: 'A prepaid bus pass starts at $48 and loses $6 per ride, reaching $0 after 8 rides. What does <span class="math">(8, 0)</span> represent?',
          type: 'multi_input',
          fields: [
            { key: 'meaning', label: 'Meaning of (8, 0)', kind: 'select', options: ['', '8 rides until the pass balance is $0', 'Initial balance of $8', '$8 left after 0 rides'], ans: '8 rides until the pass balance is $0' }
          ],
          hint: 'x = rides, y = dollars left.',
          explain: '(8, 0) means x = 8 rides leaves y = $0.'
        },
        {
          id: 'm1p1_6', tag: 'Discrete vs. Continuous',
          prompt: 'State whether a graph of 6 isolated plotted dots (no connecting curve) is <strong>Discrete</strong> or <strong>Continuous</strong>.',
          type: 'multi_input',
          fields: [
            { key: 'dc', label: 'Graph Type', kind: 'select', options: ['', 'Discrete', 'Continuous'], ans: 'Discrete' }
          ],
          hint: 'Discrete graphs consist of separate, unconnected points.',
          explain: 'Unconnected individual points form a Discrete graph.'
        },
        {
          id: 'm1p1_7', tag: 'Domain & Range (Ray)',
          prompt: 'A ray starts at closed point <span class="math">(0, -3)</span> and extends up and right forever through <span class="math">(4, 5)</span>. Pick its Domain and Range.',
          type: 'multi_input',
          fields: [
            { key: 'dom', label: 'Domain (Interval)', kind: 'select', options: ['', '[0, ∞)', '(-∞, 0]', '[-3, ∞)', '(-∞, ∞)'], ans: '[0, ∞)' },
            { key: 'rng', label: 'Range (Interval)', kind: 'select', options: ['', '[-3, ∞)', '(0, ∞)', '(-∞, -3]', '(-∞, ∞)'], ans: '[-3, ∞)' }
          ],
          hint: 'x starts at 0 and goes right forever; y starts at -3 and goes up forever.',
          explain: 'Domain is [0, ∞) and Range is [-3, ∞).'
        },
        {
          id: 'm1p1_8', tag: 'Set-Builder to Interval',
          prompt: 'Convert <span class="math">{y | y &ge; 4}</span> into interval notation.',
          type: 'multi_input',
          fields: [
            { key: 'intv', label: 'Interval Notation', kind: 'select', options: ['', '[4, ∞)', '(4, ∞)', '(-∞, 4]', '(-∞, 4)'], ans: '[4, ∞)' }
          ],
          hint: '≥ uses a square bracket [ on 4, and ∞ always uses ).',
          explain: 'y ≥ 4 includes 4 and goes up to infinity: [4, ∞).'
        }
      ],
      quiz: [
        {
          id: 'm1q1_1', multi: false, kind: 'mc',
          prompt: 'Which relation below is <strong>linear</strong>?',
          options: [
            { id: 'A', html: '<span class="math">y = 4x<sup>2</sup> - 7</span>' },
            { id: 'B', html: '<span class="math">6x - 5y = 30</span>' },
            { id: 'C', html: '<span class="math">y = 9 - <span class="rad"><span class="rad-sign">&radic;</span><span class="rad-body">2x</span></span></span>' },
            { id: 'D', html: '<span class="math">f(x) = |x + 3|</span>' }
          ],
          ans: ['B'],
          optionFeedback: {
            A: 'The x² exponent creates a parabola (quadratic), which is nonlinear.',
            B: 'Correct! 6x - 5y = 30 is in Standard Linear Form Ax + By = C with both variables to the 1st power.',
            C: 'A square root around x creates a curved radical function, which is nonlinear.',
            D: 'Absolute value |x + 3| creates a V-shape corner, which is nonlinear.'
          },
          explain: 'Only 6x - 5y = 30 has x and y to the first power with no roots, exponents, or absolute values.'
        },
        {
          id: 'm1q1_2', multi: false, kind: 'mc',
          prompt: 'A pool tank drains linearly as shown: Hour 0 → 120 gal, Hour 1 → 96 gal, Hour 2 → 72 gal, Hour 5 → 0 gal. Identify the x-intercept and y-intercept and what they represent.',
          options: [
            { id: 'A', html: 'x-int (0, 120): initial gallons; y-int (5, 0): hours to empty' },
            { id: 'B', html: 'x-int (5, 0): hours to drain the tank; y-int (0, 120): starting gallons in the tank' },
            { id: 'C', html: 'x-int (0, 5): hours to drain; y-int (120, 0): starting gallons' },
            { id: 'D', html: 'x-int (5, 0): gallons left after 5 hours; y-int (0, 120): drain rate per hour' }
          ],
          ans: ['B'],
          optionFeedback: {
            A: 'You swapped the x-intercept and y-intercept! Remember (x, 0) is on the x-axis and (0, y) is on the y-axis.',
            B: 'Correct! (5, 0) is where y = 0 gallons (5 hours to drain), and (0, 120) is where x = 0 hours (120 starting gallons).',
            C: 'You reversed the coordinates of both points—hour is x and gallons is y.',
            D: '120 is the starting amount at hour 0, not the drain rate (which is 24 gal/hr).'
          },
          explain: 'x-intercept (5, 0) gives hours until empty; y-intercept (0, 120) gives initial gallons.'
        },
        {
          id: 'm1q1_3', multi: false, kind: 'mc',
          prompt: 'Is the graph shown below discrete, continuous, both, or neither?',
          svgPrompt: { kind: 'discrete', points: [[-4,3],[-2,-1],[0,2],[3,4],[5,-3]], range: 6 },
          options: [
            { id: 'A', html: 'Discrete' },
            { id: 'B', html: 'Continuous' },
            { id: 'C', html: 'Both discrete and continuous' },
            { id: 'D', html: 'Neither discrete nor continuous' }
          ],
          ans: ['A'],
          optionFeedback: {
            A: 'Correct! Separate, unconnected plotted points represent a discrete relation.',
            B: 'A continuous graph has an unbroken curve or line connecting values without gaps.',
            C: 'A scatter of isolated points is discrete only, not continuous.',
            D: 'Isolated coordinate points are the classic example of a discrete graph.'
          },
          explain: 'Unconnected individual dots form a discrete graph.'
        },
        {
          id: 'm1q1_4', multi: false, kind: 'mc',
          prompt: 'Is the graph shown below discrete, continuous, both, or neither?',
          svgPrompt: { kind: 'poly', coeffs: [0.15, 0, -1.2, 0, 1], range: 5 },
          options: [
            { id: 'A', html: 'Discrete' },
            { id: 'B', html: 'Continuous' },
            { id: 'C', html: 'Both discrete and continuous' },
            { id: 'D', html: 'Neither discrete nor continuous' }
          ],
          ans: ['B'],
          optionFeedback: {
            A: 'Discrete graphs consist of separate, unconnected dots—here the curve flows smoothly without breaks.',
            B: 'Correct! An unbroken smooth curve over an interval of real numbers is continuous.',
            C: 'A single smooth curve with no isolated points is continuous only.',
            D: 'Smooth unbroken curves are continuous.'
          },
          explain: 'An unbroken curve across all x-values is continuous.'
        },
        {
          id: 'm1q1_5', multi: false, kind: 'mc',
          prompt: 'Find the Domain and Range of the linear graph shown below (arrows on both ends).',
          svgPrompt: { kind: 'linear', m: 0.75, b: -2, range: 6 },
          options: [
            { id: 'A', html: 'Domain: <span class="math">{x | x &ge; 0}</span>, <span class="math">[0, &infin;)</span>; Range: <span class="math">{y | y &ge; -2}</span>, <span class="math">[-2, &infin;)</span>' },
            { id: 'B', html: 'Domain: <span class="math">{x | x &isin; &#8477;}</span>, <span class="math">(-&infin;, &infin;)</span>; Range: <span class="math">{y | y &isin; &#8477;}</span>, <span class="math">(-&infin;, &infin;)</span>' },
            { id: 'C', html: 'Domain: <span class="math">{x | x &isin; &#8477;}</span>, <span class="math">(-&infin;, &infin;)</span>; Range: <span class="math">{y | y &le; 0}</span>, <span class="math">(-&infin;, 0]</span>' },
            { id: 'D', html: 'Domain: <span class="math">{x | x &le; 0}</span>, <span class="math">(-&infin;, 0]</span>; Range: <span class="math">{y | y &isin; &#8477;}</span>, <span class="math">(-&infin;, &infin;)</span>' }
          ],
          ans: ['B'],
          optionFeedback: {
            A: 'Arrows at both ends mean the line continues forever left/down AND right/up—do not stop at the y-intercept!',
            B: 'Correct! Non-vertical, non-horizontal lines with arrows on both ends span all real numbers for both Domain and Range.',
            C: 'Check the upward arrow on the right—y keeps rising toward +∞, not stopping at 0.',
            D: 'The left and right arrows show x goes from -∞ to +∞.'
          },
          explain: 'A slanted line extending infinitely in both directions has Domain (-∞, ∞) and Range (-∞, ∞).'
        },
        {
          id: 'm1q1_6', multi: false, kind: 'mc',
          prompt: 'Find the Domain and Range of the upward parabola with vertex <span class="math">(-1, -4)</span> shown below.',
          svgPrompt: { kind: 'parabola', a: 1, b: 2, c: -3, range: 6, points: [{x:-1,y:-4,color:'#4F46E5'}] },
          options: [
            { id: 'A', html: 'Domain: <span class="math">[-1, &infin;)</span>; Range: <span class="math">[-4, &infin;)</span>' },
            { id: 'B', html: 'Domain: <span class="math">(-&infin;, &infin;)</span>; Range: <span class="math">[-4, &infin;)</span>' },
            { id: 'C', html: 'Domain: <span class="math">(-&infin;, &infin;)</span>; Range: <span class="math">(-&infin;, -4]</span>' },
            { id: 'D', html: 'Domain: <span class="math">[-4, &infin;)</span>; Range: <span class="math">(-&infin;, &infin;)</span>' }
          ],
          ans: ['B'],
          optionFeedback: {
            A: 'The left arm of the parabola goes to -∞ as well, so Domain is all real numbers (-∞, ∞), not [-1, ∞).',
            B: 'Correct! Domain spans (-∞, ∞) and the lowest y-value is -4 going up to ∞ → [-4, ∞).',
            C: 'The parabola opens UPWARD from y = -4, so y ≥ -4 ([-4, ∞)), not y ≤ -4.',
            D: 'You swapped Domain and Range! [-4, ∞) is the Range (y-values), not the Domain.'
          },
          explain: 'Domain is all real numbers (-∞, ∞); Range starts at vertex y = -4 and goes up: [-4, ∞).'
        },
        {
          id: 'm1q1_7', multi: false, kind: 'mc',
          prompt: 'Which equation is <strong>nonlinear</strong>?',
          options: [
            { id: 'A', html: '<span class="math">y = ' + frac('3', '4') + 'x - 5</span>' },
            { id: 'B', html: '<span class="math">2x + 9y = 18</span>' },
            { id: 'C', html: '<span class="math">y = 5 - x<sup>3</sup></span>' },
            { id: 'D', html: '<span class="math">f(x) = -6</span>' }
          ],
          ans: ['C'],
          optionFeedback: {
            A: 'y = (3/4)x - 5 is slope-intercept form of a line (linear).',
            B: '2x + 9y = 18 is standard form of a line (linear).',
            C: 'Correct! The exponent x³ makes this cubic function nonlinear.',
            D: 'f(x) = -6 is a constant horizontal line (linear).'
          },
          explain: 'x³ has degree 3, so y = 5 - x³ is nonlinear.'
        },
        {
          id: 'm1q1_8', multi: false, kind: 'mc',
          prompt: 'A hiker starts at 1,200 ft elevation and climbs 300 ft per hour. Which ordered pair is the <strong>y-intercept</strong>?',
          options: [
            { id: 'A', html: '(0, 1200)' },
            { id: 'B', html: '(1200, 0)' },
            { id: 'C', html: '(0, 300)' },
            { id: 'D', html: '(-4, 0)' }
          ],
          ans: ['A'],
          optionFeedback: {
            A: 'Correct! At hour x = 0, the initial elevation is y = 1200 → (0, 1200).',
            B: 'You swapped x and y—time is x = 0 at the y-intercept.',
            C: '300 is the slope (rate per hour), not the starting elevation.',
            D: '(-4, 0) is the x-intercept (where y = 0), not the y-intercept.'
          },
          explain: 'The y-intercept occurs at x = 0, giving (0, 1200).'
        },
        {
          id: 'm1q1_9', multi: false, kind: 'mc',
          prompt: 'Write the range <span class="math">{y | y &le; 5}</span> in interval notation.',
          options: [
            { id: 'A', html: '<span class="math">(-&infin;, 5)</span>' },
            { id: 'B', html: '<span class="math">(-&infin;, 5]</span>' },
            { id: 'C', html: '<span class="math">[5, &infin;)</span>' },
            { id: 'D', html: '<span class="math">[5, -&infin;)</span>' }
          ],
          ans: ['B'],
          optionFeedback: {
            A: '≤ includes 5, so use a square bracket ] on 5 instead of a parenthesis ).',
            B: 'Correct! Everything from -∞ up to and including 5 is (-∞, 5].',
            C: 'y ≤ 5 goes DOWN to -∞, not up to +∞.',
            D: 'Interval notation always writes the smaller value (-∞) on the left and larger value (5) on the right.'
          },
          explain: 'y ≤ 5 goes from -∞ to 5 inclusive: (-∞, 5].'
        },
        {
          id: 'm1q1_10', multi: true, kind: 'mc',
          prompt: 'Which of the following represent <strong>discrete</strong> situations? Select all that apply.',
          options: [
            { id: 'A', html: 'Number of concert tickets sold vs. total revenue' },
            { id: 'B', html: 'Exact temperature outdoors measured continuously over 24 hours' },
            { id: 'C', html: 'A set of 5 isolated points <span class="math">{(1,2), (2,5), (3,1), (4,0), (5,4)}</span>' },
            { id: 'D', html: 'Height of a growing tree recorded continuously over 10 years' }
          ],
          ans: ['A', 'C'],
          optionFeedback: {
            A: 'Correct! You can only sell whole numbers of tickets (0, 1, 2, 3...), making the domain discrete.',
            B: 'Time and temperature vary smoothly without gaps—that is continuous.',
            C: 'Correct! A finite list of separate ordered pairs is discrete.',
            D: 'Tree height over time is continuous.'
          },
          explain: 'Countable whole-number inputs (tickets) and finite point sets are discrete.'
        }
      ]
    },
    {
      id: 'sec2',
      title: '02 · Key Features, Extrema, Symmetry & End Behavior',
      subtitle: 'Compare extrema, identify relative max/min, symmetry, and end behavior.',
      concepts: [
        { id: 'c2_ext', label: '1. Extrema & Features', manipId: 'm1_features', qIds: ['m1p2_1', 'm1p2_2', 'm1p2_3'] },
        { id: 'c2_sym', label: '2. Symmetry & End Behavior', manipId: 'm1_symmetry', qIds: ['m1p2_4', 'm1p2_5', 'm1p2_6'] }
      ],
      practice: [
        {
          id: 'm1p2_1', tag: 'Comparing Minima',
          prompt: 'Function <span class="math">f(x)</span> has minimum at <span class="math">(2, -3)</span>. Function <span class="math">g(x)</span> has vertex/minimum at <span class="math">(-1, -5)</span>. Which function has the <strong>lesser minimum</strong>?',
          type: 'multi_input',
          fields: [
            { key: 'fn', label: 'Lesser minimum', kind: 'select', options: ['', 'f(x)', 'g(x)'], ans: 'g(x)' },
            { key: 'val', label: 'Minimum y-value of g(x)', placeholder: '-5', ans: -5 }
          ],
          hint: 'Compare the y-values: -5 < -3.',
          explain: 'g(x) has minimum -5, which is less than -3.'
        },
        {
          id: 'm1p2_2', tag: 'End Behavior Arrows',
          prompt: 'For a curve whose left arrow points DOWN and right arrow points UP, complete the end behavior.',
          type: 'multi_input',
          fields: [
            { key: 'left', label: 'As x → -∞, y →', kind: 'select', options: ['', '-∞', '+∞'], ans: '-∞' },
            { key: 'right', label: 'As x → +∞, y →', kind: 'select', options: ['', '-∞', '+∞'], ans: '+∞' }
          ],
          hint: 'Left = x → -∞; Right = x → +∞. Down = -∞; Up = +∞.',
          explain: 'Left down means y → -∞; right up means y → +∞.'
        },
        {
          id: 'm1p2_3', tag: 'Increasing / Decreasing Intervals',
          prompt: 'An upward parabola has vertex <span class="math">(4, -9)</span>. Over which x-interval is it <strong>increasing</strong>?',
          type: 'multi_input',
          fields: [
            { key: 'inc', label: 'Increasing interval', kind: 'select', options: ['', 'x > 4', 'x < 4', 'x > -9'], ans: 'x > 4' }
          ],
          hint: 'Use the vertex x-coordinate (4). Going up on the right side is x > 4.',
          explain: 'Opening upward means it decreases for x < 4 and increases for x > 4.'
        },
        {
          id: 'm1p2_4', tag: 'Relative Maxima & Minima',
          prompt: 'A smooth curve rises to a peak at <span class="math">(-2, 4)</span>, dips to a valley at <span class="math">(3, -2)</span>, then rises forever. Where is the <strong>relative maximum</strong>?',
          type: 'multi_input',
          fields: [
            { key: 'xmax', label: 'x-value of relative max', placeholder: '-2', ans: -2 },
            { key: 'xmin', label: 'x-value of relative min', placeholder: '3', ans: 3 }
          ],
          hint: 'Relative max = hilltop x; relative min = valley x.',
          explain: 'Relative maximum occurs at x = -2; relative minimum at x = 3.'
        },
        {
          id: 'm1p2_5', tag: 'Even vs. Odd Symmetry',
          prompt: 'Match each symmetry type to its visual rule.',
          type: 'multi_input',
          fields: [
            { key: 'even', label: 'Even symmetry', kind: 'select', options: ['', 'Reflects across y-axis (line symmetry)', 'Rotates 180° around origin (point symmetry)'], ans: 'Reflects across y-axis (line symmetry)' },
            { key: 'odd', label: 'Odd symmetry', kind: 'select', options: ['', 'Reflects across y-axis (line symmetry)', 'Rotates 180° around origin (point symmetry)'], ans: 'Rotates 180° around origin (point symmetry)' }
          ],
          hint: 'Even = mirror across y-axis (like y = x²). Odd = 180° turn around (0, 0) (like y = x³).',
          explain: 'Even has y-axis line symmetry; Odd has origin point symmetry.'
        },
        {
          id: 'm1p2_6', tag: 'Horizontal Line End Behavior',
          prompt: 'For the constant function <span class="math">g(x) = -4</span>, as <span class="math">x &rarr; &infin;</span>, what does <span class="math">y</span> approach?',
          type: 'multi_input',
          fields: [
            { key: 'lim', label: 'y approaches', placeholder: '-4', ans: -4 }
          ],
          hint: 'A horizontal line stays at y = -4 forever.',
          explain: 'Every point on g(x) = -4 has y = -4, so y → -4.'
        }
      ],
      quiz: [
        {
          id: 'm1q2_1', multi: true, kind: 'mc', graphOptions: true,
          prompt: 'For which graph(s) is it true that as <span class="math">x &rarr; &infin;, y &rarr; &infin;</span>? Select all that apply.',
          options: [
            { id: 'A', svg: { kind: 'linear', m: 2, b: 1, range: 5 } },
            { id: 'B', svg: { kind: 'linear', m: 0, b: -3, range: 5 } },
            { id: 'C', svg: { kind: 'parabola', a: -0.5, b: 2, c: 1, range: 5 } },
            { id: 'D', svg: { kind: 'poly', coeffs: [0.35, 0, -1, 0], range: 5 } }
          ],
          ans: ['A', 'D'],
          optionFeedback: {
            A: 'Correct! Positive slope line rises forever on the right (as x → ∞, y → ∞).',
            B: 'Horizontal line y = -3 stays at -3 forever (y → -3, not ∞).',
            C: 'This downward parabola drops toward -∞ on the right (y → -∞).',
            D: 'Correct! The right arm rises toward +∞ as x → ∞.'
          },
          explain: 'Graphs A and D have right-hand arrows pointing upward (y → ∞ as x → ∞).'
        },
        {
          id: 'm1q2_2', multi: false, kind: 'mc',
          prompt: 'Compare <span class="math">g(x)</span> shown on the graph with <span class="math">f(x)</span> described below: <br><em>f(x): Nonlinear, minimum at (2, 1), opens upward.</em><br>Which function has the <strong>lesser minimum</strong>?',
          svgPrompt: { kind: 'parabola', a: 1, b: -2, c: -1, range: 5, points: [{x:1,y:-2,color:'#4F46E5'}] },
          options: [
            { id: 'A', html: '<span class="math">f(x)</span>' },
            { id: 'B', html: '<span class="math">g(x)</span>' },
            { id: 'C', html: 'They have the same minimum' },
            { id: 'D', html: 'Neither has a minimum' }
          ],
          ans: ['B'],
          optionFeedback: {
            A: 'f(x) has minimum y = 1, whereas the vertex of g(x) is down at y = -2 (-2 < 1).',
            B: 'Correct! g(x) reaches a minimum of y = -2, which is less than f(x)’s minimum of y = 1.',
            C: 'Compare the lowest y-values: -2 ≠ 1.',
            D: 'Both open upward, so both have minima.'
          },
          explain: 'g(x) has vertex (1, -2), so its minimum y = -2 is less than f(x)’s minimum y = 1.'
        },
        {
          id: 'm1q2_3', multi: false, kind: 'mc', graphOptions: true,
          prompt: 'Which graph matches these key features: <strong>Linear, decreasing for all x, x-intercept at (3, 0), y-intercept at (0, 2)</strong>?',
          options: [
            { id: 'A', svg: { kind: 'linear', m: -2/3, b: 2, range: 5, points: [{x:3,y:0},{x:0,y:2}] } },
            { id: 'B', svg: { kind: 'linear', m: 2/3, b: -2, range: 5 } },
            { id: 'C', svg: { kind: 'linear', m: -1.5, b: 3, range: 5 } },
            { id: 'D', svg: { kind: 'parabola', a: -0.5, b: 1, c: 2, range: 5 } }
          ],
          ans: ['A'],
          optionFeedback: {
            A: 'Correct! Straight line sloping down from (0, 2) through (3, 0).',
            B: 'This line is INCREASING and has y-intercept (0, -2) instead of (0, 2).',
            C: 'You swapped the intercepts: (0, 3) and (2, 0) instead of (0, 2) and (3, 0).',
            D: 'A parabola is nonlinear!'
          },
          explain: 'Line through (0, 2) and (3, 0) decreases with slope -2/3 → Graph A.'
        },
        {
          id: 'm1q2_4', multi: false, kind: 'mc',
          prompt: 'For what value of <span class="math">x</span> does the graphed function have a <strong>relative maximum</strong>?',
          svgPrompt: { kind: 'poly', coeffs: [0.35, -0.525, -2.1, 1.5], range: 5 },
          options: [
            { id: 'A', html: '<span class="math">x &approx; -1</span>' },
            { id: 'B', html: '<span class="math">x &approx; 2</span>' },
            { id: 'C', html: '<span class="math">x &approx; 2.6</span>' },
            { id: 'D', html: '<span class="math">x = 1.5</span>' }
          ],
          ans: ['A'],
          optionFeedback: {
            A: 'Correct! The hilltop (local peak) occurs near x = -1.',
            B: 'Near x = 2 is a valley (relative MINIMUM), not a maximum.',
            C: '2.6 is the height (y-value) of the peak, not the x-value!',
            D: '1.5 is the y-intercept at x = 0, not the turning point peak.'
          },
          explain: 'A relative maximum is a local hilltop; here the peak is near x = -1.'
        },
        {
          id: 'm1q2_5', multi: true, kind: 'mc',
          prompt: 'Which key features describe the parabola <span class="math">f(x) = (x + 1)<sup>2</sup> - 4</span> shown below? Select all that apply.',
          svgPrompt: { kind: 'parabola', a: 1, b: 2, c: -3, range: 5, points: [{x:-1,y:-4,color:'#4F46E5'}] },
          options: [
            { id: 'A', html: '<span class="math">f(x)</span> has x-intercepts at <span class="math">(-3, 0)</span> and <span class="math">(1, 0)</span>.' },
            { id: 'B', html: 'As <span class="math">x &rarr; -&infin;, f(x) &rarr; &infin;</span> and as <span class="math">x &rarr; &infin;, f(x) &rarr; -&infin;</span>.' },
            { id: 'C', html: '<span class="math">f(x)</span> has a minimum value of <span class="math">-4</span>.' },
            { id: 'D', html: '<span class="math">f(x)</span> has a y-intercept at <span class="math">(0, -3)</span>.' },
            { id: 'E', html: '<span class="math">f(x)</span> has a minimum value of <span class="math">-1</span>.' }
          ],
          ans: ['A', 'C', 'D'],
          optionFeedback: {
            A: 'Correct! Setting (x + 1)² - 4 = 0 gives x = 1 and x = -3.',
            B: 'Both arms point UPWARD, so as x → ∞, f(x) → +∞ (not -∞).',
            C: 'Correct! The lowest y-value at the vertex (-1, -4) is -4.',
            D: 'Correct! Plugging x = 0 gives f(0) = 1 - 4 = -3 → (0, -3).',
            E: '-1 is the x-coordinate of the vertex, not the minimum y-value.'
          },
          explain: 'x-intercepts (-3, 0) and (1, 0), minimum value -4, and y-intercept (0, -3).'
        },
        {
          id: 'm1q2_6', multi: false, kind: 'mc',
          prompt: 'What type of symmetry does the W-shaped graph of <span class="math">f(x) = 0.25x<sup>4</sup> - 2x<sup>2</sup></span> exhibit?',
          svgPrompt: { kind: 'poly', coeffs: [0.25, 0, -2, 0, 0], range: 5 },
          options: [
            { id: 'A', html: 'odd symmetry (point symmetry)' },
            { id: 'B', html: 'even symmetry (line symmetry across y-axis)' },
            { id: 'C', html: 'Both odd and even symmetry' },
            { id: 'D', html: 'No symmetry' }
          ],
          ans: ['B'],
          optionFeedback: {
            A: 'Rotating 180° flips the W upside down into an M, so it does not have odd symmetry.',
            B: 'Correct! The left half mirrors the right half across the y-axis (f(-x) = f(x)).',
            C: 'Only the zero function f(x) = 0 has both even and odd symmetry.',
            D: 'Look at the y-axis: both valleys match at (-2, -4) and (2, -4).'
          },
          explain: 'Mirror symmetry across the y-axis is even (line) symmetry.'
        },
        {
          id: 'm1q2_7', multi: false, kind: 'mc',
          prompt: 'Use the graph of <span class="math">f(x) = -0.3x<sup>3</sup> + 1.5x</span> to describe its end behavior.',
          svgPrompt: { kind: 'poly', coeffs: [-0.3, 0, 1.5, 0], range: 5 },
          options: [
            { id: 'A', html: 'As <span class="math">x &rarr; -&infin;, y &rarr; &infin;</span> and as <span class="math">x &rarr; &infin;, y &rarr; -&infin;</span>' },
            { id: 'B', html: 'As <span class="math">x &rarr; -&infin;, y &rarr; -&infin;</span> and as <span class="math">x &rarr; &infin;, y &rarr; &infin;</span>' },
            { id: 'C', html: 'As <span class="math">x &rarr; -&infin;, y &rarr; &infin;</span> and as <span class="math">x &rarr; &infin;, y &rarr; &infin;</span>' },
            { id: 'D', html: 'As <span class="math">x &rarr; -&infin;, y &rarr; -&infin;</span> and as <span class="math">x &rarr; &infin;, y &rarr; -&infin;</span>' }
          ],
          ans: ['A'],
          optionFeedback: {
            A: 'Correct! The left side rises to +∞ and the right side falls to -∞.',
            B: 'You reversed both ends—here the left arrow goes UP and the right arrow goes DOWN.',
            C: 'Right end goes down (-∞), not up (+∞).',
            D: 'Left end goes up (+∞), not down (-∞).'
          },
          explain: 'Negative leading cubic rises on the left (y → ∞) and falls on the right (y → -∞).'
        },
        {
          id: 'm1q2_8', multi: false, kind: 'mc',
          prompt: 'What type of symmetry does <span class="math">g(x) = x<sup>3</sup> - 3x</span> exhibit?',
          svgPrompt: { kind: 'poly', coeffs: [0.4, 0, -1.6, 0], range: 5 },
          options: [
            { id: 'A', html: 'odd symmetry (180° point symmetry about origin)' },
            { id: 'B', html: 'even symmetry (y-axis line symmetry)' },
            { id: 'C', html: 'Both odd and even symmetry' },
            { id: 'D', html: 'No symmetry' }
          ],
          ans: ['A'],
          optionFeedback: {
            A: 'Correct! Rotating the graph 180° around (0, 0) maps the curve onto itself (g(-x) = -g(x)).',
            B: 'Folding across the y-axis flips the peaks onto opposite sides vertically, so it is not even.',
            C: 'A nonzero cubic cannot be both even and odd.',
            D: 'Check (x, y) vs (-x, -y): every point has a matching opposite point across (0, 0).'
          },
          explain: '180° rotational symmetry about the origin is odd (point) symmetry.'
        },
        {
          id: 'm1q2_9', multi: false, kind: 'mc',
          prompt: 'A parabola opens downward with vertex <span class="math">(-2, 7)</span>. Over which interval is the function <strong>decreasing</strong>?',
          options: [
            { id: 'A', html: '<span class="math">x &lt; -2</span>' },
            { id: 'B', html: '<span class="math">x &gt; -2</span>' },
            { id: 'C', html: '<span class="math">y &lt; 7</span>' },
            { id: 'D', html: '<span class="math">x &gt; 7</span>' }
          ],
          ans: ['B'],
          optionFeedback: {
            A: 'To the left of the peak (x < -2), a downward parabola is climbing UP (increasing), not decreasing.',
            B: 'Correct! After reaching its peak at x = -2, the curve falls downward for x > -2.',
            C: 'Increasing/decreasing intervals are always written using x-values, not y-values.',
            D: '7 is the y-coordinate of the vertex; use the x-coordinate -2.'
          },
          explain: 'A downward parabola increases for x < -2 and decreases for x > -2.'
        },
        {
          id: 'm1q2_10', multi: false, kind: 'mc',
          prompt: 'A continuous function has domain <span class="math">(-&infin;, &infin;)</span>, vertex at <span class="math">(5, 3)</span>, and end behavior <span class="math">y &rarr; -&infin;</span> on both ends. How many x-intercepts does it have?',
          options: [
            { id: 'A', html: '0' },
            { id: 'B', html: '1' },
            { id: 'C', html: '2' },
            { id: 'D', html: 'Cannot be determined' }
          ],
          ans: ['C'],
          optionFeedback: {
            A: 'Since the vertex y = +3 is ABOVE the x-axis and both ends drop to -∞, it must cross the x-axis twice!',
            B: '1 x-intercept happens only when the vertex touches y = 0.',
            C: 'Correct! Starting above the x-axis at (5, 3) and going to -∞ on both sides forces 2 x-intercepts.',
            D: 'The vertex height (+3) and downward end behavior uniquely guarantee 2 crossings.'
          },
          explain: 'Vertex above the x-axis with downward arms on both sides crosses the x-axis 2 times.'
        }
      ]
    },
    {
      id: 'sec3',
      title: '03 · Transformations, Piecewise & Inequalities',
      subtitle: 'Transform parent functions, evaluate/graph piecewise rules, and graph linear inequalities.',
      concepts: [
        { id: 'c3_trans', label: '1. Transformations', manipId: 'm1_transform', qIds: ['m1p3_1', 'm1p3_2', 'm1p3_3'] },
        { id: 'c3_piece', label: '2. Piecewise Functions', manipId: 'm1_piecewise', qIds: ['m1p3_4', 'm1p3_5'] },
        { id: 'c3_ineq', label: '3. Linear Inequalities', manipId: 'm1_ineq', qIds: ['m1p3_6', 'm1p3_7'] }
      ],
      practice: [
        {
          id: 'm1p3_1', tag: 'Single Translation',
          prompt: 'Describe the translation from <span class="math">y = x<sup>2</sup></span> to <span class="math">y = (x - 6)<sup>2</sup></span>.',
          type: 'multi_input',
          fields: [
            { key: 'dir', label: 'Direction', kind: 'select', options: ['', 'right', 'left', 'up', 'down'], ans: 'right' },
            { key: 'units', label: 'Units', placeholder: '6', ans: 6 }
          ],
          hint: 'Inside parentheses (x - h) flips the sign: -6 means RIGHT 6.',
          explain: '(x - 6)² shifts the parent parabola right 6 units.'
        },
        {
          id: 'm1p3_2', tag: 'Absolute Value Transformations',
          prompt: 'Identify every transformation from <span class="math">f(x) = |x|</span> to <span class="math">g(x) = -3|x - 4| + 2</span>.',
          type: 'multi_input',
          fields: [
            { key: 'refl', label: 'Reflected over x-axis?', kind: 'select', options: ['', 'Yes', 'No'], ans: 'Yes' },
            { key: 'stretch', label: 'Vertical stretch factor', placeholder: '3', ans: 3 },
            { key: 'horiz', label: 'Horizontal shift', kind: 'select', options: ['', 'Right 4', 'Left 4'], ans: 'Right 4' },
            { key: 'vert', label: 'Vertical shift', kind: 'select', options: ['', 'Up 2', 'Down 2'], ans: 'Up 2' }
          ],
          hint: '- flips over x-axis; 3 stretches vertically; (x - 4) moves right 4; +2 moves up 2.',
          explain: 'Reflected over x-axis, vertical stretch by 3, right 4, up 2.'
        },
        {
          id: 'm1p3_3', tag: 'Write Translated Equation',
          prompt: 'Write the vertex <span class="math">(h, k)</span> of <span class="math">y = (x + 5)<sup>2</sup> - 2</span>.',
          type: 'multi_input',
          fields: [
            { key: 'h', label: 'h', placeholder: '-5', ans: -5 },
            { key: 'k', label: 'k', placeholder: '-2', ans: -2 }
          ],
          hint: 'Left 5 (h = -5) and Down 2 (k = -2).',
          explain: 'Vertex is (-5, -2).'
        },
        {
          id: 'm1p3_4', tag: 'Piecewise Endpoints',
          prompt: 'For <span class="math">h(x) = { -2 if x &lt; 0;  x + 1 if x &ge; 0 }</span>, identify dot types at x = 0.',
          type: 'multi_input',
          fields: [
            { key: 'p1', label: 'At (0, -2) for x < 0', kind: 'select', options: ['', 'Open circle', 'Closed circle'], ans: 'Open circle' },
            { key: 'p2', label: 'At (0, 1) for x ≥ 0', kind: 'select', options: ['', 'Open circle', 'Closed circle'], ans: 'Closed circle' }
          ],
          hint: 'Strict < or > gets an open circle; ≤ or ≥ gets a closed circle.',
          explain: 'x < 0 has an open circle at (0, -2); x ≥ 0 has a closed circle at (0, 1).'
        },
        {
          id: 'm1p3_5', tag: 'Evaluate Piecewise Function',
          prompt: 'Using <span class="math">f(x) = { 3x - 1 if x &le; 2;  5 if x &gt; 2 }</span>, find <span class="math">f(2)</span> and <span class="math">f(4)</span>.',
          type: 'multi_input',
          fields: [
            { key: 'f2', label: 'f(2) =', placeholder: '5', ans: 5 },
            { key: 'f4', label: 'f(4) =', placeholder: '5', ans: 5 }
          ],
          hint: '2 satisfies x ≤ 2 → 3(2) - 1 = 5. 4 satisfies x > 2 → 5.',
          explain: 'f(2) = 3(2) - 1 = 5 and f(4) = 5.'
        },
        {
          id: 'm1p3_6', tag: 'Linear Inequality Boundary & Shade',
          prompt: 'Rewrite <span class="math">3y &ge; -6x + 9</span> in slope-intercept form and test <span class="math">(0, 0)</span>.',
          type: 'multi_input',
          fields: [
            { key: 'm', label: 'Slope m', placeholder: '-2', ans: -2 },
            { key: 'b', label: 'y-int b', placeholder: '3', ans: 3 },
            { key: 'line', label: 'Line type', kind: 'select', options: ['', 'Solid', 'Dashed'], ans: 'Solid' },
            { key: 'origin', label: 'Is (0, 0) shaded?', kind: 'select', options: ['', 'Yes (TRUE)', 'No (FALSE)'], ans: 'No (FALSE)' }
          ],
          hint: 'Divide by 3: y ≥ -2x + 3. At (0, 0): 0 ≥ 3 is FALSE.',
          explain: 'y ≥ -2x + 3 is SOLID and shaded ABOVE (away from (0, 0)).'
        },
        {
          id: 'm1p3_7', tag: 'Testing Points in Inequality',
          prompt: 'Which points satisfy <span class="math">2x - 4 &lt; -y</span>? Pick YES or NO for each.',
          type: 'multi_input',
          fields: [
            { key: 'pt1', label: '(0, 0)', kind: 'select', options: ['', 'YES', 'NO'], ans: 'YES' },
            { key: 'pt2', label: '(3, 1)', kind: 'select', options: ['', 'YES', 'NO'], ans: 'NO' },
            { key: 'pt3', label: '(-1, 5)', kind: 'select', options: ['', 'YES', 'NO'], ans: 'YES' }
          ],
          hint: 'Plug x and y in: (0,0) → -4 < 0 (YES). (3,1) → 2 < -1 (NO). (-1,5) → -6 < -5 (YES).',
          explain: '(0, 0) and (-1, 5) make the strict inequality true.'
        }
      ],
      quiz: [
        {
          id: 'm1q3_1', multi: false, kind: 'mc',
          prompt: 'Describe the translation from the parent function <span class="math">y = x<sup>2</sup></span> to <span class="math">y = (x + 5)<sup>2</sup></span>.',
          options: [
            { id: 'A', html: 'right 5 units' },
            { id: 'B', html: 'left 5 units' },
            { id: 'C', html: 'up 5 units' },
            { id: 'D', html: 'down 5 units' }
          ],
          ans: ['B'],
          optionFeedback: {
            A: 'Remember inside parentheses the sign is opposite: (x + 5) = (x - (-5)) moves LEFT 5, not right 5.',
            B: 'Correct! Adding 5 inside the square shifts the graph left 5 units.',
            C: 'Vertical shifts (+5) go OUTSIDE the parentheses, like x² + 5.',
            D: 'Down 5 is x² - 5 (outside the square).'
          },
          explain: '(x + 5)² shifts horizontally left 5 units.'
        },
        {
          id: 'm1q3_2', multi: false, kind: 'mc',
          prompt: 'Describe ALL transformations of <span class="math">f(x) = |x|</span> to produce <span class="math">g(x) = -3|x - 4| + 7</span>.',
          options: [
            { id: 'A', html: 'Reflect over x-axis, vertical stretch by 3, right 4, up 7' },
            { id: 'B', html: 'Reflect over x-axis, vertical stretch by 3, left 4, up 7' },
            { id: 'C', html: 'Reflect over y-axis, vertical shrink by 3, right 4, down 7' },
            { id: 'D', html: 'Vertical stretch by 3, right 4, down 7' }
          ],
          ans: ['A'],
          optionFeedback: {
            A: 'Correct! Negative in front flips over the x-axis, 3 stretches vertically, (x - 4) moves right 4, and +7 moves up 7.',
            B: 'Sign error inside |x - 4|: subtracting 4 inside moves RIGHT 4, not left 4.',
            C: 'A leading negative outside |x| reflects across the x-axis (vertical flip), not the y-axis, and 3 > 1 is a stretch.',
            D: 'You missed the x-axis reflection from the negative sign and flipped +7 (up 7) to down 7.'
          },
          explain: 'g(x) = -3|x - 4| + 7 reflects over the x-axis, stretches vertically by 3, shifts right 4, and shifts up 7.'
        },
        {
          id: 'm1q3_3', multi: false, kind: 'mc',
          prompt: 'Which equation matches a parabola with vertex <span class="math">(4, -3)</span> and <span class="math">a = 1</span>?',
          options: [
            { id: 'A', html: '<span class="math">y = (x + 4)<sup>2</sup> - 3</span>' },
            { id: 'B', html: '<span class="math">y = (x - 4)<sup>2</sup> - 3</span>' },
            { id: 'C', html: '<span class="math">y = (x - 4)<sup>2</sup> + 3</span>' },
            { id: 'D', html: '<span class="math">y = (x - 3)<sup>2</sup> + 4</span>' }
          ],
          ans: ['B'],
          optionFeedback: {
            A: 'Sign error on h: (x + 4)² puts the vertex at x = -4 instead of +4.',
            B: 'Correct! y = (x - h)² + k with (h, k) = (4, -3) is y = (x - 4)² - 3.',
            C: 'Do not flip the sign of k: -3 stays -3, not +3.',
            D: 'You swapped h and k!'
          },
          explain: 'Vertex (4, -3) gives y = (x - 4)² - 3.'
        },
        {
          id: 'm1q3_4', multi: false, kind: 'mc', graphOptions: true,
          prompt: 'Select the graph of <span class="math">3y &ge; -6x + 9</span>.',
          options: [
            { id: 'A', svg: { kind: 'linearIneq', m: -2, b: 3, dashed: false, shade: 'above', range: 5 } },
            { id: 'B', svg: { kind: 'linearIneq', m: -2, b: 3, dashed: true, shade: 'above', range: 5 } },
            { id: 'C', svg: { kind: 'linearIneq', m: -2, b: 3, dashed: false, shade: 'below', range: 5 } },
            { id: 'D', svg: { kind: 'linearIneq', m: 2, b: 3, dashed: false, shade: 'above', range: 5 } }
          ],
          ans: ['A'],
          optionFeedback: {
            A: 'Correct! Dividing by 3 gives y ≥ -2x + 3: solid line (≥) with y-intercept 3, slope -2, shaded above.',
            B: '≥ includes the equal bar, so the boundary line must be SOLID, not dashed.',
            C: 'Test (0, 0): 0 ≥ 9 is FALSE, so shade ABOVE the line (away from (0, 0)), not below.',
            D: 'Check the slope sign: -6/3 = -2 (sloping down), not +2.'
          },
          explain: 'y ≥ -2x + 3 has slope -2, y-intercept 3, solid line, and shades above.'
        },
        {
          id: 'm1q3_5', multi: true, kind: 'mc',
          prompt: 'Select ALL points contained in the shaded region of <span class="math">4x - 6 &lt; -2y</span>.',
          options: [
            { id: 'A', html: '(0, 0)' },
            { id: 'B', html: '(2, 0)' },
            { id: 'C', html: '(-1, 4)' },
            { id: 'D', html: '(1, 1)' },
            { id: 'E', html: '(0, 3)' }
          ],
          ans: ['A', 'C'],
          optionFeedback: {
            A: 'Correct! 4(0) - 6 < -2(0) gives -6 < 0, which is TRUE.',
            B: 'Plug in (2, 0): 4(2) - 6 < -2(0) gives 2 < 0, which is FALSE.',
            C: 'Correct! 4(-1) - 6 < -2(4) gives -10 < -8, which is TRUE.',
            D: 'Plug in (1, 1): 4(1) - 6 = -2 and -2(1) = -2; -2 < -2 is FALSE (strict < excludes the boundary line).',
            E: 'Plug in (0, 3): -6 < -6 is FALSE (boundary point excluded by <).'
          },
          explain: 'Testing each point in 4x - 6 < -2y shows only (0, 0) and (-1, 4) make it strictly true.'
        },
        {
          id: 'm1q3_6', multi: false, kind: 'mc', graphOptions: true,
          prompt: 'Select the graph of <span class="math">h(x) = { -2 if x &lt; -1;  x + 1 if x &ge; 1 }</span>.',
          options: [
            {
              id: 'A',
              svg: {
                kind: 'piecewise', range: 5,
                pieces: [
                  { m: 0, b: -2, xMin: -5, xMax: -1, openEnd: true },
                  { m: 1, b: 1, xMin: 1, xMax: 5, closedStart: true }
                ]
              }
            },
            {
              id: 'B',
              svg: {
                kind: 'piecewise', range: 5,
                pieces: [
                  { m: 0, b: -2, xMin: -5, xMax: -1, closedEnd: true },
                  { m: 1, b: 1, xMin: 1, xMax: 5, openStart: true }
                ]
              }
            },
            {
              id: 'C',
              svg: {
                kind: 'piecewise', range: 5,
                pieces: [
                  { m: 0, b: 2, xMin: -5, xMax: -1, openEnd: true },
                  { m: 1, b: 1, xMin: 1, xMax: 5, closedStart: true }
                ]
              }
            },
            {
              id: 'D',
              svg: {
                kind: 'piecewise', range: 5,
                pieces: [
                  { m: 0, b: -2, xMin: -5, xMax: -1, openEnd: true },
                  { m: -1, b: 3, xMin: 1, xMax: 5, closedStart: true }
                ]
              }
            }
          ],
          ans: ['A'],
          optionFeedback: {
            A: 'Correct! Horizontal ray y = -2 ends with an OPEN dot at (-1, -2), and line y = x + 1 starts with a CLOSED dot at (1, 2).',
            B: 'Open and closed circles are swapped! x < -1 needs OPEN at (-1, -2) and x ≥ 1 needs CLOSED at (1, 2).',
            C: 'The left piece is at y = +2 instead of y = -2.',
            D: 'The right piece slopes downward (-x + 3) instead of upward (x + 1).'
          },
          explain: 'y = -2 for x < -1 has an open dot at (-1, -2); y = x + 1 for x ≥ 1 has a closed dot at (1, 2) with slope 1.'
        },
        {
          id: 'm1q3_7', multi: false, kind: 'mc',
          prompt: 'Which transformation maps <span class="math">f(x) = |x|</span> to <span class="math">g(x) = ' + frac('1', '2') + '|x + 6| - 1</span>?',
          options: [
            { id: 'A', html: 'Vertical compression by 1/2, left 6, down 1' },
            { id: 'B', html: 'Vertical stretch by 2, right 6, down 1' },
            { id: 'C', html: 'Vertical compression by 1/2, right 6, down 1' },
            { id: 'D', html: 'Vertical compression by 1/2, left 6, up 1' }
          ],
          ans: ['A'],
          optionFeedback: {
            A: 'Correct! 1/2 compresses vertically, (x + 6) shifts left 6, and -1 shifts down 1.',
            B: '1/2 is a vertical compression (0 < a < 1), and +6 inside shifts LEFT, not right.',
            C: 'Inside (x + 6) shifts LEFT 6, not right 6.',
            D: '-1 outside shifts DOWN 1, not up 1.'
          },
          explain: '1/2 compresses vertically, +6 inside shifts left 6, and -1 shifts down 1.'
        },
        {
          id: 'm1q3_8', multi: false, kind: 'mc',
          prompt: 'For <span class="math">p(x) = { 2x + 3 if x &lt; 1;  -x + 4 if x &ge; 1 }</span>, evaluate <span class="math">p(1)</span>.',
          options: [
            { id: 'A', html: '5' },
            { id: 'B', html: '3' },
            { id: 'C', html: '8' },
            { id: 'D', html: 'Undefined' }
          ],
          ans: ['B'],
          optionFeedback: {
            A: '5 comes from plugging x = 1 into 2x + 3, but that rule is ONLY for x < 1 (strictly less than 1)!',
            B: 'Correct! Since 1 satisfies x ≥ 1, use -x + 4 → -(1) + 4 = 3.',
            C: 'Do not add both pieces together—evaluate only the branch whose condition includes x = 1.',
            D: 'Because the second branch uses ≥ 1, p(1) is defined.'
          },
          explain: 'x = 1 belongs to x ≥ 1, so p(1) = -1 + 4 = 3.'
        },
        {
          id: 'm1q3_9', multi: false, kind: 'mc',
          prompt: 'Which inequality describes the half-plane with a <strong>dashed</strong> line through <span class="math">(0, -2)</span> and <span class="math">(2, 2)</span> shaded <strong>below</strong> the line?',
          options: [
            { id: 'A', html: '<span class="math">y &lt; 2x - 2</span>' },
            { id: 'B', html: '<span class="math">y &le; 2x - 2</span>' },
            { id: 'C', html: '<span class="math">y &gt; 2x - 2</span>' },
            { id: 'D', html: '<span class="math">y &lt; -2x - 2</span>' }
          ],
          ans: ['A'],
          optionFeedback: {
            A: 'Correct! Slope = (2 - (-2))/(2 - 0) = 2, y-intercept = -2, dashed + below is y < 2x - 2.',
            B: '≤ gives a SOLID line, not dashed.',
            C: 'y > shades ABOVE the line, not below.',
            D: 'Check the slope: from (0, -2) to (2, 2) rises +4 over +2, so slope is +2, not -2.'
          },
          explain: 'Slope 2, y-intercept -2, dashed + below gives y < 2x - 2.'
        },
        {
          id: 'm1q3_10', multi: false, kind: 'mc',
          prompt: 'If you shift <span class="math">f(x) = x<sup>2</sup></span> right 3 units and down 8 units, what is the new equation?',
          options: [
            { id: 'A', html: '<span class="math">g(x) = (x + 3)<sup>2</sup> - 8</span>' },
            { id: 'B', html: '<span class="math">g(x) = (x - 3)<sup>2</sup> - 8</span>' },
            { id: 'C', html: '<span class="math">g(x) = (x - 3)<sup>2</sup> + 8</span>' },
            { id: 'D', html: '<span class="math">g(x) = (x - 8)<sup>2</sup> - 3</span>' }
          ],
          ans: ['B'],
          optionFeedback: {
            A: '(x + 3) shifts LEFT 3, not right 3.',
            B: 'Correct! Right 3 is (x - 3) and down 8 is -8.',
            C: '+8 shifts UP 8, not down 8.',
            D: 'You swapped the horizontal shift (3) and vertical shift (8).'
          },
          explain: 'Right 3 and down 8 produces (x - 3)² - 8.'
        }
      ]
    }
  ],

  // Diagnostic Test: 15 questions (5 per section)
  diagnostic: [
    {
      num: 1, section: 'sec1', multi: false, kind: 'mc',
      prompt: 'Which equation represents a <strong>nonlinear</strong> function?',
      options: [
        { id: 'A', html: '<span class="math">5x + 2y = 14</span>' },
        { id: 'B', html: '<span class="math">y = 7 - 2x</span>' },
        { id: 'C', html: '<span class="math">y = 3x<sup>2</sup> + 1</span>' },
        { id: 'D', html: '<span class="math">f(x) = 4</span>' }
      ],
      ans: ['C'],
      optionFeedback: {
        A: '5x + 2y = 14 is linear in standard form.',
        B: 'y = 7 - 2x is linear in slope-intercept form.',
        C: 'Correct! The x² term makes this quadratic (nonlinear).',
        D: 'f(x) = 4 is a constant linear function.'
      },
      explain: 'y = 3x² + 1 has degree 2, so it is nonlinear.'
    },
    {
      num: 2, section: 'sec1', multi: false, kind: 'mc',
      prompt: 'A bakery starts with 90 loaves at 8 AM (Hour 0) and sells 15 loaves per hour until 0 loaves remain at Hour 6. What does the x-intercept <span class="math">(6, 0)</span> represent?',
      options: [
        { id: 'A', html: 'The bakery started with 6 loaves.' },
        { id: 'B', html: 'It took 6 hours to sell all 90 loaves.' },
        { id: 'C', html: '90 loaves remain after 6 hours.' },
        { id: 'D', html: 'The bakery sells 6 loaves per hour.' }
      ],
      ans: ['B'],
      optionFeedback: {
        A: 'Initial loaves is the y-intercept (0, 90), not (6, 0).',
        B: 'Correct! At x = 6 hours, y = 0 loaves remain.',
        C: 'y = 0 means 0 loaves remain, not 90.',
        D: 'The rate per hour is the slope (-15), not x = 6.'
      },
      explain: '(6, 0) means 6 hours pass until 0 loaves remain.'
    },
    {
      num: 3, section: 'sec1', multi: false, kind: 'mc',
      prompt: 'Find the Domain and Range of the downward parabola with vertex <span class="math">(3, 5)</span>.',
      svgPrompt: { kind: 'parabola', a: -1, b: 6, c: -4, range: 6, points: [{x:3,y:5,color:'#4F46E5'}] },
      options: [
        { id: 'A', html: 'Domain: <span class="math">(-&infin;, &infin;)</span>; Range: <span class="math">(-&infin;, 5]</span>' },
        { id: 'B', html: 'Domain: <span class="math">(-&infin;, &infin;)</span>; Range: <span class="math">[5, &infin;)</span>' },
        { id: 'C', html: 'Domain: <span class="math">(-&infin;, 3]</span>; Range: <span class="math">(-&infin;, 5]</span>' },
        { id: 'D', html: 'Domain: <span class="math">(-&infin;, 5]</span>; Range: <span class="math">(-&infin;, &infin;)</span>' }
      ],
      ans: ['A'],
      optionFeedback: {
        A: 'Correct! Both arms extend left/right forever ((-∞, ∞)), and y reaches a maximum of 5 ((-∞, 5]).',
        B: 'Because it opens DOWNWARD from y = 5, y ≤ 5 ((-∞, 5]), not [5, ∞).',
        C: 'Domain extends infinitely in both x-directions, not stopping at 3.',
        D: 'You swapped Domain and Range.'
      },
      explain: 'Domain is (-∞, ∞) and Range is (-∞, 5].'
    },
    {
      num: 4, section: 'sec1', multi: false, kind: 'mc',
      prompt: 'A graph shows 7 separate dots representing quiz scores (1 through 7 quizzes) vs. total points. Is this graph discrete or continuous?',
      options: [
        { id: 'A', html: 'Discrete' },
        { id: 'B', html: 'Continuous' },
        { id: 'C', html: 'Both discrete and continuous' },
        { id: 'D', html: 'Neither discrete nor continuous' }
      ],
      ans: ['A'],
      optionFeedback: {
        A: 'Correct! Separate unconnected points represent a discrete relation.',
        B: 'Continuous graphs connect values smoothly with no gaps.',
        C: 'A set of isolated dots is discrete only.',
        D: 'Isolated points form a discrete graph.'
      },
      explain: 'Countable separated points are discrete.'
    },
    {
      num: 5, section: 'sec1', multi: false, kind: 'mc',
      prompt: 'Write the domain <span class="math">{x | x &gt; -2}</span> in interval notation.',
      options: [
        { id: 'A', html: '<span class="math">[-2, &infin;)</span>' },
        { id: 'B', html: '<span class="math">(-2, &infin;)</span>' },
        { id: 'C', html: '<span class="math">(-&infin;, -2)</span>' },
        { id: 'D', html: '<span class="math">(-2, &infin;]</span>' }
      ],
      ans: ['B'],
      optionFeedback: {
        A: 'Strict > does not include -2, so use parenthesis (, not bracket [.',
        B: 'Correct! Strictly greater than -2 is (-2, ∞).',
        C: 'x > -2 goes to +∞, not -∞.',
        D: 'Infinity never uses a square bracket ].'
      },
      explain: 'Strict > uses ( on -2 and ) on ∞: (-2, ∞).'
    },
    {
      num: 6, section: 'sec2', multi: true, kind: 'mc', graphOptions: true,
      prompt: 'For which graph(s) is it true that as <span class="math">x &rarr; -&infin;, y &rarr; -&infin;</span>? Select all that apply.',
      options: [
        { id: 'A', svg: { kind: 'linear', m: 1.5, b: -1, range: 5 } },
        { id: 'B', svg: { kind: 'parabola', a: 0.5, b: 0, c: -2, range: 5 } },
        { id: 'C', svg: { kind: 'parabola', a: -0.5, b: 0, c: 2, range: 5 } },
        { id: 'D', svg: { kind: 'linear', m: -1.5, b: 1, range: 5 } }
      ],
      ans: ['A', 'C'],
      optionFeedback: {
        A: 'Correct! On the left side (x → -∞), this positively sloped line goes down toward -∞.',
        B: 'An upward parabola rises toward +∞ on the left side.',
        C: 'Correct! A downward parabola falls toward -∞ on the left side.',
        D: 'A negatively sloped line rises toward +∞ on the left side.'
      },
      explain: 'As x → -∞ means look at the LEFT arrow: Graphs A and C point downward (-∞).'
    },
    {
      num: 7, section: 'sec2', multi: false, kind: 'mc',
      prompt: 'Compare <span class="math">f(x)</span> (minimum at <span class="math">(4, -3)</span>) and <span class="math">g(x)</span> (minimum at <span class="math">(-2, -6)</span>). Which has the lesser minimum?',
      options: [
        { id: 'A', html: '<span class="math">f(x)</span>' },
        { id: 'B', html: '<span class="math">g(x)</span>' },
        { id: 'C', html: 'They are equal' },
        { id: 'D', html: 'Cannot be determined' }
      ],
      ans: ['B'],
      optionFeedback: {
        A: 'Compare the y-values (-3 vs -6), not the x-values (4 vs -2): -6 < -3.',
        B: 'Correct! Minimum y = -6 is less than minimum y = -3.',
        C: '-3 ≠ -6.',
        D: 'Both minima are given directly as y-coordinates.'
      },
      explain: '-6 is lower than -3, so g(x) has the lesser minimum.'
    },
    {
      num: 8, section: 'sec2', multi: false, kind: 'mc',
      prompt: 'What type of symmetry does <span class="math">y = x<sup>4</sup> - 3x<sup>2</sup> + 2</span> have?',
      svgPrompt: { kind: 'poly', coeffs: [0.3, 0, -1.8, 0, 2], range: 5 },
      options: [
        { id: 'A', html: 'odd symmetry (point symmetry)' },
        { id: 'B', html: 'even symmetry (y-axis line symmetry)' },
        { id: 'C', html: 'Both odd and even' },
        { id: 'D', html: 'No symmetry' }
      ],
      ans: ['B'],
      optionFeedback: {
        A: 'The graph does not match after a 180° rotation about the origin.',
        B: 'Correct! Even powers of x produce a graph symmetric across the y-axis.',
        C: 'Only y = 0 is both even and odd.',
        D: 'Both halves mirror across the y-axis.'
      },
      explain: 'Mirror symmetry across the y-axis is even symmetry.'
    },
    {
      num: 9, section: 'sec2', multi: false, kind: 'mc',
      prompt: 'For the graph below, identify the x-value of its <strong>relative minimum</strong>.',
      svgPrompt: { kind: 'poly', coeffs: [0.35, -0.525, -2.1, 1.5], range: 5 },
      options: [
        { id: 'A', html: '<span class="math">x &approx; -1</span>' },
        { id: 'B', html: '<span class="math">x &approx; 2</span>' },
        { id: 'C', html: '<span class="math">x &approx; -2</span>' },
        { id: 'D', html: '<span class="math">x = 0</span>' }
      ],
      ans: ['B'],
      optionFeedback: {
        A: 'Near x = -1 is a hilltop (relative MAXIMUM), not a relative minimum.',
        B: 'Correct! The valley (local bottom) occurs near x = 2.',
        C: '-2 is near the y-value of the valley, not the x-value.',
        D: 'At x = 0 the curve is decreasing, not at a turning point.'
      },
      explain: 'The local valley sits near x = 2.'
    },
    {
      num: 10, section: 'sec2', multi: false, kind: 'mc',
      prompt: 'Describe the end behavior of <span class="math">f(x) = -2x<sup>4</sup> + 5x<sup>2</sup></span>.',
      options: [
        { id: 'A', html: 'As <span class="math">x &rarr; -&infin;, y &rarr; -&infin;</span> and as <span class="math">x &rarr; &infin;, y &rarr; -&infin;</span>' },
        { id: 'B', html: 'As <span class="math">x &rarr; -&infin;, y &rarr; &infin;</span> and as <span class="math">x &rarr; &infin;, y &rarr; &infin;</span>' },
        { id: 'C', html: 'As <span class="math">x &rarr; -&infin;, y &rarr; &infin;</span> and as <span class="math">x &rarr; &infin;, y &rarr; -&infin;</span>' },
        { id: 'D', html: 'As <span class="math">x &rarr; -&infin;, y &rarr; -&infin;</span> and as <span class="math">x &rarr; &infin;, y &rarr; &infin;</span>' }
      ],
      ans: ['A'],
      optionFeedback: {
        A: 'Correct! Even degree (4) means both ends go the same direction, and negative lead (-2) sends both down to -∞.',
        B: 'You missed the negative leading coefficient -2, which flips both ends downward.',
        C: 'Opposite ends only occur for ODD degrees, whereas degree 4 is EVEN.',
        D: 'Opposite ends occur for odd degrees, not degree 4.'
      },
      explain: 'Even degree + negative leading coefficient → both ends fall to -∞.'
    },
    {
      num: 11, section: 'sec3', multi: false, kind: 'mc',
      prompt: 'How does <span class="math">y = x<sup>2</sup> - 7</span> shift from the parent function <span class="math">y = x<sup>2</sup></span>?',
      options: [
        { id: 'A', html: 'right 7 units' },
        { id: 'B', html: 'left 7 units' },
        { id: 'C', html: 'up 7 units' },
        { id: 'D', html: 'down 7 units' }
      ],
      ans: ['D'],
      optionFeedback: {
        A: 'Horizontal shifts are inside (x - 7)²; outside -7 shifts vertically.',
        B: 'Left 7 would be (x + 7)².',
        C: '+7 shifts up; -7 shifts down.',
        D: 'Correct! Subtracting 7 outside shifts down 7 units.'
      },
      explain: 'y = x² - 7 translates down 7 units.'
    },
    {
      num: 12, section: 'sec3', multi: false, kind: 'mc',
      prompt: 'Describe the transformations from <span class="math">f(x) = |x|</span> to <span class="math">g(x) = 4|x + 2| - 3</span>.',
      options: [
        { id: 'A', html: 'Vertical stretch by 4, left 2, down 3' },
        { id: 'B', html: 'Vertical stretch by 4, right 2, down 3' },
        { id: 'C', html: 'Vertical shrink by 4, left 2, up 3' },
        { id: 'D', html: 'Reflect over x-axis, stretch by 4, left 2, down 3' }
      ],
      ans: ['A'],
      optionFeedback: {
        A: 'Correct! Factor 4 > 1 stretches vertically, (x + 2) moves left 2, and -3 moves down 3.',
        B: 'Sign error inside |x + 2|: +2 inside moves LEFT 2, not right 2.',
        C: '4 > 1 is a stretch (not shrink) and -3 moves down (not up).',
        D: '4 is positive, so there is no reflection over the x-axis.'
      },
      explain: '4 stretches vertically, +2 inside shifts left 2, and -3 shifts down 3.'
    },
    {
      num: 13, section: 'sec3', multi: false, kind: 'mc',
      prompt: 'Evaluate <span class="math">h(-3)</span> for <span class="math">h(x) = { 4x + 5 if x &le; -3;  x<sup>2</sup> if x &gt; -3 }</span>.',
      options: [
        { id: 'A', html: '9' },
        { id: 'B', html: '-7' },
        { id: 'C', html: '2' },
        { id: 'D', html: '-17' }
      ],
      ans: ['B'],
      optionFeedback: {
        A: '9 comes from (-3)² in the second rule, which only applies for x > -3 (not x = -3).',
        B: 'Correct! Since -3 ≤ -3, use 4(-3) + 5 = -12 + 5 = -7.',
        C: 'Sum of the two branches—evaluate only the matching rule.',
        D: 'Arithmetic sign error: -12 + 5 = -7, not -17.'
      },
      explain: 'x = -3 satisfies x ≤ -3, giving 4(-3) + 5 = -7.'
    },
    {
      num: 14, section: 'sec3', multi: false, kind: 'mc', graphOptions: true,
      prompt: 'Select the graph of <span class="math">2y &lt; 4x - 6</span>.',
      options: [
        { id: 'A', svg: { kind: 'linearIneq', m: 2, b: -3, dashed: true, shade: 'below', range: 5 } },
        { id: 'B', svg: { kind: 'linearIneq', m: 2, b: -3, dashed: false, shade: 'below', range: 5 } },
        { id: 'C', svg: { kind: 'linearIneq', m: 2, b: -3, dashed: true, shade: 'above', range: 5 } },
        { id: 'D', svg: { kind: 'linearIneq', m: 2, b: -6, dashed: true, shade: 'below', range: 5 } }
      ],
      ans: ['A'],
      optionFeedback: {
        A: 'Correct! Dividing by 2 gives y < 2x - 3: dashed line (<), y-intercept -3, slope 2, shaded below.',
        B: 'Strict < requires a DASHED line, not solid.',
        C: 'Test (0, 0): 0 < -6 is FALSE, so shade BELOW (away from (0, 0)), not above.',
        D: 'You forgot to divide -6 by 2 when isolating y (-6/2 = -3).'
      },
      explain: 'y < 2x - 3 is dashed and shaded below.'
    },
    {
      num: 15, section: 'sec3', multi: true, kind: 'mc',
      prompt: 'Select ALL points in the solution region of <span class="math">y &ge; -2x + 3</span>.',
      options: [
        { id: 'A', html: '(0, 0)' },
        { id: 'B', html: '(0, 3)' },
        { id: 'C', html: '(2, 1)' },
        { id: 'D', html: '(1, 0)' }
      ],
      ans: ['B', 'C'],
      optionFeedback: {
        A: 'At (0, 0): 0 ≥ 3 is FALSE.',
        B: 'Correct! At (0, 3): 3 ≥ 3 is TRUE because ≥ includes the solid boundary.',
        C: 'Correct! At (2, 1): 1 ≥ -4 + 3 = -1 is TRUE.',
        D: 'At (1, 0): 0 ≥ -2 + 3 = 1 is FALSE.'
      },
      explain: '(0, 3) is on the solid boundary (3 ≥ 3) and (2, 1) gives 1 ≥ -1.'
    }
  ],

  // Practice Test A: 20 questions modeling Mod 1 Exam Blueprint (100% fresh numbers/graphs)
  testA: {
    id: 'testA',
    title: 'Practice Test A',
    subtitle: '20 questions covering all Module 1 Relations & Functions skills.',
    items: [
      {
        num: 1, section: 'sec1', multi: false, kind: 'mc',
        prompt: 'Which equation below is <strong>linear</strong>?',
        options: [
          { id: 'A', html: '<span class="math">h(x) = 2x<sup>2</sup> + 7</span>' },
          { id: 'B', html: '<span class="math">5x - 8y = -24</span>' },
          { id: 'C', html: '<span class="math">y = 4 - <span class="rad"><span class="rad-sign">&radic;</span><span class="rad-body">5x</span></span></span>' },
          { id: 'D', html: '<span class="math">y = |2x - 1|</span>' }
        ],
        ans: ['B'],
        optionFeedback: {
          A: 'The x² term makes h(x) quadratic (nonlinear).',
          B: 'Correct! 5x - 8y = -24 is standard linear form Ax + By = C.',
          C: 'The square root √(5x) makes this nonlinear.',
          D: 'Absolute value |2x - 1| creates a sharp V-turn (nonlinear).'
        },
        explain: '5x - 8y = -24 has degree 1 in both x and y.'
      },
      {
        num: 2, section: 'sec1', multi: false, kind: 'mc',
        prompt: '<strong>SAVINGS:</strong> A gift card balance decreases steadily: Week 0 → $90, Week 1 → $72, Week 2 → $54, Week 5 → $0. Which statement accurately identifies and interprets the x- and y-intercepts?',
        options: [
          { id: 'A', html: 'x-int (0, 90): initial balance; y-int (5, 0): weeks to empty' },
          { id: 'B', html: 'x-int (5, 0): weeks to spend all money; y-int (0, 90): initial balance on the card' },
          { id: 'C', html: 'x-int (0, 5): weeks to empty; y-int (90, 0): initial balance' },
          { id: 'D', html: 'x-int (5, 0): dollars spent per week; y-int (0, 90): total weeks' }
        ],
        ans: ['B'],
        optionFeedback: {
          A: 'You swapped the x-intercept and y-intercept.',
          B: 'Correct! (5, 0) means 5 weeks until $0 remains, and (0, 90) means $90 initially.',
          C: 'You reversed the (Week, Amount) coordinates.',
          D: '90 is the initial dollars at Week 0, not total weeks.'
        },
        explain: 'x-intercept (5, 0) is weeks to reach $0; y-intercept (0, 90) is starting dollars.'
      },
      {
        num: 3, section: 'sec2', multi: true, kind: 'mc', graphOptions: true,
        prompt: 'For which function(s) is it true that as <span class="math">x &rarr; &infin;, y &rarr; &infin;</span>? Select all that apply.',
        options: [
          { id: 'A', svg: { kind: 'linear', m: 2, b: -1, range: 5 } },
          { id: 'B', svg: { kind: 'linear', m: 0, b: 3, range: 5 } },
          { id: 'C', svg: { kind: 'poly', coeffs: [0.4, 0, -1.5, 0, 0], range: 5 } },
          { id: 'D', svg: { kind: 'parabola', a: -0.6, b: 2, c: 1, range: 5 } },
          { id: 'E', svg: { kind: 'poly', coeffs: [0.35, 0, -1, 0], range: 5 } }
        ],
        ans: ['A', 'C', 'E'],
        optionFeedback: {
          A: 'Correct! Positive-slope line goes up to +∞ as x → ∞.',
          B: 'Constant line y = 3 stays at 3 (does not go to ∞).',
          C: 'Correct! W-shaped curve rises toward +∞ on the right.',
          D: 'Downward parabola drops toward -∞ on the right.',
          E: 'Correct! Cubic with positive right end goes to +∞ as x → ∞.'
        },
        explain: 'Graphs A, C, and E all point upward on the far right (as x → ∞, y → ∞).'
      },
      {
        num: 4, section: 'sec2', multi: false, kind: 'mc',
        prompt: 'Compare <span class="math">g(x)</span> graphed below with <span class="math">f(x)</span>: <em>Nonlinear, decreasing for x &lt; 4, minimum at (4, -1), both ends go to +&infin;</em>. Which function has the <strong>lesser minimum</strong>?',
        svgPrompt: { kind: 'parabola', a: 1, b: -4, c: 2, range: 5, points: [{x:2,y:-2,color:'#4F46E5'}] },
        options: [
          { id: 'A', html: '<span class="math">f(x)</span>' },
          { id: 'B', html: '<span class="math">g(x)</span>' },
          { id: 'C', html: 'Same minimum' },
          { id: 'D', html: 'Neither has a minimum' }
        ],
        ans: ['B'],
        optionFeedback: {
          A: 'f(x) has minimum y = -1, whereas g(x) reaches down to y = -2 (-2 < -1).',
          B: 'Correct! g(x) has vertex (2, -2), so its minimum -2 is less than -1.',
          C: '-1 ≠ -2.',
          D: 'Both open upward so both have minima.'
        },
        explain: 'g(x) has minimum y = -2 < f(x) minimum y = -1.'
      },
      {
        num: 5, section: 'sec2', multi: false, kind: 'mc', graphOptions: true,
        prompt: 'Use these key features to select the graph of <span class="math">f(x)</span>: <strong>Linear, increasing for all x, x-intercept at (2, 0), y-intercept at (0, -4), as x &rarr; -&infin;, y &rarr; -&infin;</strong>.',
        options: [
          { id: 'A', svg: { kind: 'linear', m: 2, b: -4, range: 5, points: [{x:2,y:0},{x:0,y:-4}] } },
          { id: 'B', svg: { kind: 'linear', m: 0.5, b: -2, range: 5 } },
          { id: 'C', svg: { kind: 'linear', m: -2, b: 4, range: 5 } },
          { id: 'D', svg: { kind: 'parabola', a: 1, b: 0, c: -4, range: 5 } }
        ],
        ans: ['A'],
        optionFeedback: {
          A: 'Correct! Straight line passing through (0, -4) and (2, 0), increasing.',
          B: 'This line has y-intercept (0, -2) and x-intercept (4, 0) instead of (0, -4) and (2, 0).',
          C: 'This line is decreasing and crosses at (0, 4).',
          D: 'A parabola is nonlinear!'
        },
        explain: 'Line through (0, -4) and (2, 0) with positive slope 2 is Graph A.'
      },
      {
        num: 6, section: 'sec3', multi: false, kind: 'mc',
        prompt: 'Which equation matches a parabola translated to vertex <span class="math">(5, -4)</span> with <span class="math">a = 1</span>?',
        options: [
          { id: 'A', html: '<span class="math">y = (x + 5)<sup>2</sup> - 4</span>' },
          { id: 'B', html: '<span class="math">y = (x - 5)<sup>2</sup> - 4</span>' },
          { id: 'C', html: '<span class="math">y = (x - 5)<sup>2</sup> + 4</span>' },
          { id: 'D', html: '<span class="math">y = (x + 4)<sup>2</sup> - 5</span>' }
        ],
        ans: ['B'],
        optionFeedback: {
          A: '(x + 5)² puts the vertex at x = -5 instead of +5.',
          B: 'Correct! Right 5 is (x - 5) and down 4 is -4.',
          C: '+4 puts the vertex up at y = +4 instead of -4.',
          D: 'You swapped h and k and flipped signs.'
        },
        explain: 'Vertex (5, -4) gives y = (x - 5)² - 4.'
      },
      {
        num: 7, section: 'sec2', multi: false, kind: 'mc',
        prompt: 'For what value of <span class="math">x</span> does the graphed function have a <strong>relative maximum</strong>?',
        svgPrompt: { kind: 'poly', coeffs: [0.3, 0.3, -2.1, -0.5], range: 5 },
        options: [
          { id: 'A', html: '<span class="math">x &approx; -1.9</span>' },
          { id: 'B', html: '<span class="math">x &approx; 1.2</span>' },
          { id: 'C', html: '<span class="math">x &approx; 2.4</span>' },
          { id: 'D', html: '<span class="math">x = -0.5</span>' }
        ],
        ans: ['A'],
        optionFeedback: {
          A: 'Correct! The local peak (hilltop) occurs near x = -1.9.',
          B: 'Near x = 1.2 is the local valley (relative minimum), not maximum.',
          C: '2.4 is close to the y-value at the peak rather than the x-value.',
          D: '-0.5 is the y-intercept at x = 0.'
        },
        explain: 'Derivative 0.9x² + 0.6x - 2.1 = 0 has its local maximum root at x ≈ -1.9.'
      },
      {
        num: 8, section: 'sec1', multi: false, kind: 'mc',
        prompt: 'True or false: The graph shown below is <strong>discrete</strong>.',
        svgPrompt: { kind: 'discrete', points: [[-3,4],[-1,-2],[1,3],[4,-1]], range: 5 },
        options: [
          { id: 'A', html: 'True' },
          { id: 'B', html: 'False' }
        ],
        ans: ['A'],
        optionFeedback: {
          A: 'Correct! Distinct, unconnected points define a discrete graph.',
          B: 'Only connected curves/lines are continuous; isolated dots are discrete (True).'
        },
        explain: 'Isolated dots without connecting lines are discrete (True).'
      },
      {
        num: 9, section: 'sec3', multi: false, kind: 'mc', graphOptions: true,
        prompt: 'Select the graph of <span class="math">2y &ge; -4x + 6</span>.',
        options: [
          { id: 'A', svg: { kind: 'linearIneq', m: -2, b: 3, dashed: true, shade: 'above', range: 5 } },
          { id: 'B', svg: { kind: 'linearIneq', m: -2, b: 3, dashed: false, shade: 'above', range: 5 } },
          { id: 'C', svg: { kind: 'linearIneq', m: -2, b: 3, dashed: false, shade: 'below', range: 5 } },
          { id: 'D', svg: { kind: 'linearIneq', m: -2, b: 6, dashed: false, shade: 'above', range: 5 } }
        ],
        ans: ['B'],
        optionFeedback: {
          A: '≥ includes the equal bar, so use a SOLID line, not dashed.',
          B: 'Correct! y ≥ -2x + 3 has a solid line through (0, 3) with slope -2 and shades above.',
          C: 'Test (0, 0): 0 ≥ 6 is FALSE, so shade ABOVE (away from (0, 0)), not below.',
          D: 'You forgot to divide +6 by 2 (6/2 = 3, not 6).'
        },
        explain: 'y ≥ -2x + 3 is solid and shaded above.'
      },
      {
        num: 10, section: 'sec2', multi: true, kind: 'mc',
        prompt: 'Which key features describe <span class="math">f(x) = (x - 2)<sup>2</sup> - 4</span> shown below? Select all that apply.',
        svgPrompt: { kind: 'parabola', a: 1, b: -4, c: 0, range: 5, points: [{x:2,y:-4,color:'#4F46E5'}] },
        options: [
          { id: 'A', html: '<span class="math">f(x)</span> has an x-intercept at <span class="math">(4, 0)</span>.' },
          { id: 'B', html: 'As <span class="math">x &rarr; -&infin;, f(x) &rarr; &infin;</span> and as <span class="math">x &rarr; &infin;, f(x) &rarr; -&infin;</span>.' },
          { id: 'C', html: '<span class="math">f(x)</span> has a minimum value of <span class="math">2</span>.' },
          { id: 'D', html: '<span class="math">f(x)</span> has a y-intercept at <span class="math">(0, 0)</span>.' },
          { id: 'E', html: '<span class="math">f(x)</span> has a minimum value of <span class="math">-4</span>.' }
        ],
        ans: ['A', 'D', 'E'],
        optionFeedback: {
          A: 'Correct! At x = 4, (4 - 2)² - 4 = 0 → (4, 0).',
          B: 'Both ends go UP (+∞), not down to -∞ on the right.',
          C: '2 is the x-coordinate of the vertex; the minimum VALUE is y = -4.',
          D: 'Correct! At x = 0, (-2)² - 4 = 0 → (0, 0).',
          E: 'Correct! The lowest y-value at the vertex (2, -4) is -4.'
        },
        explain: 'x-intercept (4, 0), y-intercept (0, 0), and minimum value -4.'
      },
      {
        num: 11, section: 'sec2', multi: false, kind: 'mc',
        prompt: 'What type of symmetry does the graph below exhibit?',
        svgPrompt: { kind: 'poly', coeffs: [0.25, 0, -2, 0, 1], range: 5 },
        options: [
          { id: 'A', html: 'odd symmetry (point symmetry)' },
          { id: 'B', html: 'even symmetry (line symmetry)' },
          { id: 'C', html: 'Both odd and even symmetry' },
          { id: 'D', html: 'No symmetry' }
        ],
        ans: ['B'],
        optionFeedback: {
          A: '180° rotation flips the curve upside down, so it is not odd.',
          B: 'Correct! Symmetric reflection across the y-axis is even (line) symmetry.',
          C: 'A nonzero quartic cannot be both even and odd.',
          D: 'Notice left and right sides mirror across the y-axis.'
        },
        explain: 'Line symmetry across the y-axis is even symmetry.'
      },
      {
        num: 12, section: 'sec3', multi: true, kind: 'mc',
        prompt: 'Select ALL points contained in the shaded region of <span class="math">2x - 6 &lt; -3y</span>.',
        options: [
          { id: 'A', html: '(0, 0)' },
          { id: 'B', html: '(3, 0)' },
          { id: 'C', html: '(-3, 2)' },
          { id: 'D', html: '(1, 2)' },
          { id: 'E', html: '(4, 1)' }
        ],
        ans: ['A', 'C'],
        optionFeedback: {
          A: 'Correct! 2(0) - 6 < -3(0) gives -6 < 0 (TRUE).',
          B: 'At (3, 0): 6 - 6 < 0 gives 0 < 0, which is FALSE (boundary excluded by <).',
          C: 'Correct! 2(-3) - 6 < -3(2) gives -12 < -6 (TRUE).',
          D: 'At (1, 2): 2 - 6 < -6 gives -4 < -6, which is FALSE.',
          E: 'At (4, 1): 8 - 6 < -3 gives 2 < -3, which is FALSE.'
        },
        explain: 'Only (0, 0) and (-3, 2) satisfy 2x - 6 < -3y.'
      },
      {
        num: 13, section: 'sec1', multi: false, kind: 'mc',
        prompt: 'Select the Domain and Range of the linear graph shown below (arrows on both ends).',
        svgPrompt: { kind: 'linear', m: -1, b: 3, range: 5 },
        options: [
          { id: 'A', html: 'Domain: <span class="math">{x | x &ge; 0}</span>, <span class="math">[0, &infin;)</span>; Range: <span class="math">{y | y &le; 3}</span>, <span class="math">(-&infin;, 3]</span>' },
          { id: 'B', html: 'Domain: <span class="math">{x | x &isin; &#8477;}</span>, <span class="math">(-&infin;, &infin;)</span>; Range: <span class="math">{y | y &isin; &#8477;}</span>, <span class="math">(-&infin;, &infin;)</span>' },
          { id: 'C', html: 'Domain: <span class="math">{x | x &isin; &#8477;}</span>, <span class="math">(-&infin;, &infin;)</span>; Range: <span class="math">{y | y &ge; 0}</span>, <span class="math">[0, &infin;)</span>' },
          { id: 'D', html: 'Domain: <span class="math">{x | x &le; 3}</span>, <span class="math">(-&infin;, 3]</span>; Range: <span class="math">{y | y &isin; &#8477;}</span>, <span class="math">(-&infin;, &infin;)</span>' }
        ],
        ans: ['B'],
        optionFeedback: {
          A: 'Arrows at both ends show the line extends indefinitely beyond (0, 3).',
          B: 'Correct! Both Domain and Range are all real numbers (-∞, ∞).',
          C: 'The right arrow continues below the x-axis toward y → -∞.',
          D: 'The x-values extend past 3 toward +∞ as well.'
        },
        explain: 'An infinite non-horizontal, non-vertical line has Domain ℝ and Range ℝ.'
      },
      {
        num: 14, section: 'sec1', multi: false, kind: 'mc',
        prompt: 'State whether the continuous W-curve shown below is discrete, continuous, both, or neither.',
        svgPrompt: { kind: 'poly', coeffs: [0.35, 0, -2.2, 0, 0], range: 5 },
        options: [
          { id: 'A', html: 'Discrete' },
          { id: 'B', html: 'Continuous' },
          { id: 'C', html: 'Both discrete and continuous' },
          { id: 'D', html: 'Neither discrete nor continuous' }
        ],
        ans: ['B'],
        optionFeedback: {
          A: 'Discrete graphs consist of separate points without connecting curves.',
          B: 'Correct! An unbroken curve is continuous.',
          C: 'A single connected curve is continuous only.',
          D: 'Unbroken curves are continuous.'
        },
        explain: 'An unbroken smooth curve is continuous.'
      },
      {
        num: 15, section: 'sec3', multi: false, kind: 'mc',
        prompt: 'Describe the translation from <span class="math">y = x<sup>2</sup></span> to <span class="math">y = x<sup>2</sup> - 6</span>.',
        options: [
          { id: 'A', html: 'right 6 units' },
          { id: 'B', html: 'left 6 units' },
          { id: 'C', html: 'up 6 units' },
          { id: 'D', html: 'down 6 units' }
        ],
        ans: ['D'],
        optionFeedback: {
          A: 'Right 6 would be (x - 6)².',
          B: 'Left 6 would be (x + 6)².',
          C: '+6 moves up; -6 moves down.',
          D: 'Correct! Subtracting 6 outside x² shifts down 6 units.'
        },
        explain: 'y = x² - 6 shifts the parent parabola down 6 units.'
      },
      {
        num: 16, section: 'sec3', multi: false, kind: 'mc', graphOptions: true,
        prompt: 'Select the graph of <span class="math">h(x) = { -1 if x &lt; -2;  x - 1 if x &ge; 1 }</span>.',
        options: [
          {
            id: 'A',
            svg: {
              kind: 'piecewise', range: 5,
              pieces: [
                { m: 0, b: -1, xMin: -5, xMax: -2, openEnd: true },
                { m: 1, b: -1, xMin: 1, xMax: 5, closedStart: true }
              ]
            }
          },
          {
            id: 'B',
            svg: {
              kind: 'piecewise', range: 5,
              pieces: [
                { m: 0, b: -1, xMin: -5, xMax: -2, closedEnd: true },
                { m: 1, b: -1, xMin: 1, xMax: 5, openStart: true }
              ]
            }
          },
          {
            id: 'C',
            svg: {
              kind: 'piecewise', range: 5,
              pieces: [
                { m: 0, b: 1, xMin: -5, xMax: -2, openEnd: true },
                { m: 1, b: -1, xMin: 1, xMax: 5, closedStart: true }
              ]
            }
          },
          {
            id: 'D',
            svg: {
              kind: 'piecewise', range: 5,
              pieces: [
                { m: 0, b: -1, xMin: -5, xMax: -2, openEnd: true },
                { m: 1, b: 1, xMin: 1, xMax: 5, closedStart: true }
              ]
            }
          }
        ],
        ans: ['A'],
        optionFeedback: {
          A: 'Correct! Open circle at (-2, -1) going left, and closed circle at (1, 0) with slope +1 going right.',
          B: 'Open and closed circles are swapped! x < -2 is open; x ≥ 1 is closed.',
          C: 'The left constant ray should be at y = -1, not y = +1.',
          D: 'At x = 1, x - 1 = 0 (closed dot at (1, 0)), not (1, 2).'
        },
        explain: 'Open dot at (-2, -1) for x < -2; closed dot at (1, 0) going up with slope 1 for x ≥ 1.'
      },
      {
        num: 17, section: 'sec2', multi: false, kind: 'mc',
        prompt: 'Use the graph below to describe the end behavior of the function.',
        svgPrompt: { kind: 'poly', coeffs: [-0.35, 0, 1.4, 0], range: 5 },
        options: [
          { id: 'A', html: 'As <span class="math">x &rarr; -&infin;, y &rarr; &infin;</span> and as <span class="math">x &rarr; &infin;, y &rarr; -&infin;</span>' },
          { id: 'B', html: 'As <span class="math">x &rarr; -&infin;, y &rarr; -&infin;</span> and as <span class="math">x &rarr; &infin;, y &rarr; -&infin;</span>' },
          { id: 'C', html: 'As <span class="math">x &rarr; -&infin;, y &rarr; &infin;</span> and as <span class="math">x &rarr; &infin;, y &rarr; &infin;</span>' },
          { id: 'D', html: 'As <span class="math">x &rarr; -&infin;, y &rarr; -&infin;</span> and as <span class="math">x &rarr; &infin;, y &rarr; &infin;</span>' }
        ],
        ans: ['A'],
        optionFeedback: {
          A: 'Correct! Left arrow rises to +∞; right arrow falls to -∞.',
          B: 'Left arrow goes UP (+∞), not down.',
          C: 'Right arrow goes DOWN (-∞), not up.',
          D: 'You reversed both ends.'
        },
        explain: 'As x → -∞, y → ∞ and as x → ∞, y → -∞.'
      },
      {
        num: 18, section: 'sec3', multi: false, kind: 'mc',
        prompt: 'Describe ALL transformations of <span class="math">f(x) = |x|</span> to form <span class="math">g(x) = -4|x - 2| + 3</span>.',
        options: [
          { id: 'A', html: 'Reflect over x-axis, vertical stretch by 4, right 2, up 3' },
          { id: 'B', html: 'Reflect over x-axis, vertical stretch by 4, left 2, up 3' },
          { id: 'C', html: 'Reflect over y-axis, vertical stretch by 4, right 2, down 3' },
          { id: 'D', html: 'Vertical stretch by 4, right 2, up 3' }
        ],
        ans: ['A'],
        optionFeedback: {
          A: 'Correct! Negative flips over x-axis, 4 stretches vertically, (x - 2) shifts right 2, and +3 shifts up 3.',
          B: '(x - 2) shifts RIGHT 2, not left 2.',
          C: 'Negative outside reflects over the x-axis (not y-axis), and +3 shifts up (not down).',
          D: 'You omitted the x-axis reflection from the negative sign in front.'
        },
        explain: 'Reflect across x-axis, vertical stretch 4, right 2, up 3.'
      },
      {
        num: 19, section: 'sec2', multi: false, kind: 'mc',
        prompt: 'For <span class="math">f(x) = (x - 2)<sup>2</sup> - 9</span> (vertex <span class="math">(2, -9)</span>, x-intercepts <span class="math">(-1, 0), (5, 0)</span>, y-intercept <span class="math">(0, -5)</span>), identify its <strong>Range</strong> and <strong>increasing interval</strong>.',
        options: [
          { id: 'A', html: 'Range: <span class="math">[-9, &infin;)</span>; Increasing: <span class="math">(2, &infin;)</span>' },
          { id: 'B', html: 'Range: <span class="math">[2, &infin;)</span>; Increasing: <span class="math">(-9, &infin;)</span>' },
          { id: 'C', html: 'Range: <span class="math">(-&infin;, -9]</span>; Increasing: <span class="math">(-&infin;, 2)</span>' },
          { id: 'D', html: 'Range: <span class="math">[-9, &infin;)</span>; Increasing: <span class="math">(-&infin;, 2)</span>' }
        ],
        ans: ['A'],
        optionFeedback: {
          A: 'Correct! Minimum y is -9 going up ([-9, ∞)), and it rises to the right of x = 2 ((2, ∞)).',
          B: 'You swapped x = 2 and y = -9!',
          C: 'Because a = 1 > 0 opens upward, Range is [-9, ∞) and increasing is (2, ∞).',
          D: 'To the left of the vertex ((-∞, 2)), the upward parabola is DECREASING, not increasing.'
        },
        explain: 'Range is [-9, ∞); increasing interval is (2, ∞).'
      },
      {
        num: 20, section: 'sec3', multi: false, kind: 'mc', graphOptions: true,
        prompt: 'Select the graph of the piecewise function <span class="math">f(x) = { -' + frac('1', '2') + 'x + 2 if x &le; 0;  -3 if x &gt; 2 }</span>.',
        options: [
          {
            id: 'A',
            svg: {
              kind: 'piecewise', range: 5,
              pieces: [
                { m: -0.5, b: 2, xMin: -5, xMax: 0, closedEnd: true },
                { m: 0, b: -3, xMin: 2, xMax: 5, openStart: true }
              ]
            }
          },
          {
            id: 'B',
            svg: {
              kind: 'piecewise', range: 5,
              pieces: [
                { m: -0.5, b: 2, xMin: -5, xMax: 0, openEnd: true },
                { m: 0, b: -3, xMin: 2, xMax: 5, closedStart: true }
              ]
            }
          },
          {
            id: 'C',
            svg: {
              kind: 'piecewise', range: 5,
              pieces: [
                { m: 0.5, b: 2, xMin: -5, xMax: 0, closedEnd: true },
                { m: 0, b: -3, xMin: 2, xMax: 5, openStart: true }
              ]
            }
          },
          {
            id: 'D',
            svg: {
              kind: 'piecewise', range: 5,
              pieces: [
                { m: -0.5, b: 2, xMin: -5, xMax: 0, closedEnd: true },
                { m: 0, b: 3, xMin: 2, xMax: 5, openStart: true }
              ]
            }
          }
        ],
        ans: ['A'],
        optionFeedback: {
          A: 'Correct! Line y = -½x + 2 ends with a CLOSED dot at (0, 2), and ray y = -3 starts with an OPEN dot at (2, -3).',
          B: 'Open and closed circles are swapped! x ≤ 0 gets CLOSED at (0, 2), and x > 2 gets OPEN at (2, -3).',
          C: 'The left line has positive slope +½ instead of -½.',
          D: 'The right constant ray is at y = +3 instead of y = -3.'
        },
        explain: 'x ≤ 0 has closed dot at (0, 2) with slope -1/2; x > 2 has open dot at (2, -3) horizontally.'
      }
    ]
  },

  // Practice Test B: 20 fresh questions (distinct from Test A and Mod 1 PDF)
  testB: {
    id: 'testB',
    title: 'Practice Test B',
    subtitle: '20 new questions · Second full Module 1 practice test.',
    items: [
      {
        num: 1, section: 'sec1', multi: false, kind: 'mc',
        prompt: 'Which equation below is <strong>linear</strong>?',
        options: [
          { id: 'A', html: '<span class="math">y = x<sup>3</sup> - 4</span>' },
          { id: 'B', html: '<span class="math">y = 5 - <span class="rad"><span class="rad-sign">&radic;</span><span class="rad-body">x + 1</span></span></span>' },
          { id: 'C', html: '<span class="math">7x + 3y = 12</span>' },
          { id: 'D', html: '<span class="math">f(x) = ' + frac('4', 'x') + ' + 2</span>' }
        ],
        ans: ['C'],
        optionFeedback: {
          A: 'Cubic exponent x³ makes this nonlinear.',
          B: 'Square root around x makes this nonlinear.',
          C: 'Correct! 7x + 3y = 12 is linear in Standard Form.',
          D: 'Variable x in the denominator makes this a nonlinear rational function.'
        },
        explain: '7x + 3y = 12 has only first-degree x and y terms.'
      },
      {
        num: 2, section: 'sec1', multi: false, kind: 'mc',
        prompt: '<strong>CANDLE:</strong> A candle burns steadily: Hour 0 → 12 in, Hour 2 → 9 in, Hour 4 → 6 in, Hour 8 → 0 in. Identify and interpret the x- and y-intercepts.',
        options: [
          { id: 'A', html: 'x-int (8, 0): hours until the candle burns out; y-int (0, 12): initial height of the candle' },
          { id: 'B', html: 'x-int (0, 12): initial height; y-int (8, 0): hours to burn out' },
          { id: 'C', html: 'x-int (0, 8): hours to burn out; y-int (12, 0): initial height' },
          { id: 'D', html: 'x-int (8, 0): inches remaining after 8 hours; y-int (0, 12): burn rate per hour' }
        ],
        ans: ['A'],
        optionFeedback: {
          A: 'Correct! (8, 0) is x = 8 hours when height y = 0; (0, 12) is initial height 12 inches at Hour 0.',
          B: 'You swapped the x-intercept and y-intercept.',
          C: 'Coordinates are reversed—hours is x and inches is y.',
          D: 'At Hour 8, height is 0 inches, and 12 is initial height rather than burn rate.'
        },
        explain: 'x-intercept (8, 0) gives hours to burn completely; y-intercept (0, 12) gives starting height.'
      },
      {
        num: 3, section: 'sec2', multi: true, kind: 'mc', graphOptions: true,
        prompt: 'For which graph(s) is it true that as <span class="math">x &rarr; -&infin;, y &rarr; &infin;</span>? Select all that apply.',
        options: [
          { id: 'A', svg: { kind: 'linear', m: -2, b: 1, range: 5 } },
          { id: 'B', svg: { kind: 'parabola', a: 0.5, b: 0, c: -3, range: 5 } },
          { id: 'C', svg: { kind: 'parabola', a: -0.5, b: 0, c: 3, range: 5 } },
          { id: 'D', svg: { kind: 'poly', coeffs: [0.35, 0, -1, 0], range: 5 } }
        ],
        ans: ['A', 'B'],
        optionFeedback: {
          A: 'Correct! Moving far left (x → -∞), this negative-slope line rises toward +∞.',
          B: 'Correct! Upward parabola rises toward +∞ on the left.',
          C: 'Downward parabola falls toward -∞ on the left.',
          D: 'Positive cubic falls toward -∞ on the left.'
        },
        explain: 'Look at the LEFT arrow (x → -∞): Graphs A and B point upward to +∞.'
      },
      {
        num: 4, section: 'sec2', multi: false, kind: 'mc',
        prompt: 'Compare <span class="math">g(x)</span> graphed below with <span class="math">f(x)</span>: <em>Nonlinear, minimum at (-3, -4), opens upward</em>. Which has the <strong>lesser minimum</strong>?',
        svgPrompt: { kind: 'parabola', a: 1, b: 2, c: -1, range: 5, points: [{x:-1,y:-2,color:'#4F46E5'}] },
        options: [
          { id: 'A', html: '<span class="math">f(x)</span>' },
          { id: 'B', html: '<span class="math">g(x)</span>' },
          { id: 'C', html: 'Equal minima' },
          { id: 'D', html: 'Neither has a minimum' }
        ],
        ans: ['A'],
        optionFeedback: {
          A: 'Correct! f(x) reaches down to y = -4, whereas g(x) only reaches y = -2 (-4 < -2).',
          B: 'g(x) has minimum y = -2, which is greater (higher) than -4.',
          C: '-4 ≠ -2.',
          D: 'Both parabolas open upward and have minima.'
        },
        explain: 'f(x) minimum -4 is less than g(x) minimum -2.'
      },
      {
        num: 5, section: 'sec2', multi: false, kind: 'mc', graphOptions: true,
        prompt: 'Select the linear graph with: <strong>decreasing for all x, x-intercept at (4, 0), y-intercept at (0, 2)</strong>.',
        options: [
          { id: 'A', svg: { kind: 'linear', m: -0.5, b: 2, range: 5, points: [{x:4,y:0},{x:0,y:2}] } },
          { id: 'B', svg: { kind: 'linear', m: 0.5, b: -2, range: 5 } },
          { id: 'C', svg: { kind: 'linear', m: -2, b: 4, range: 5 } },
          { id: 'D', svg: { kind: 'linear', m: -0.5, b: -2, range: 5 } }
        ],
        ans: ['A'],
        optionFeedback: {
          A: 'Correct! Line decreases through (0, 2) and (4, 0).',
          B: 'This line is increasing and crosses (0, -2).',
          C: 'You swapped the intercepts: (0, 4) and (2, 0) instead of (0, 2) and (4, 0).',
          D: 'This crosses (0, -2) and (-4, 0).'
        },
        explain: 'Line through (0, 2) and (4, 0) has slope -1/2 → Graph A.'
      },
      {
        num: 6, section: 'sec3', multi: false, kind: 'mc',
        prompt: 'Which equation represents a parabola with vertex <span class="math">(-4, 6)</span> and <span class="math">a = 1</span>?',
        options: [
          { id: 'A', html: '<span class="math">y = (x - 4)<sup>2</sup> + 6</span>' },
          { id: 'B', html: '<span class="math">y = (x + 4)<sup>2</sup> + 6</span>' },
          { id: 'C', html: '<span class="math">y = (x + 4)<sup>2</sup> - 6</span>' },
          { id: 'D', html: '<span class="math">y = (x + 6)<sup>2</sup> - 4</span>' }
        ],
        ans: ['B'],
        optionFeedback: {
          A: '(x - 4)² shifts RIGHT to +4 instead of left to -4.',
          B: 'Correct! Left 4 is (x + 4) and up 6 is +6.',
          C: '-6 shifts down 6 instead of up 6.',
          D: 'You swapped h (-4) and k (6).'
        },
        explain: 'Vertex (-4, 6) gives y = (x + 4)² + 6.'
      },
      {
        num: 7, section: 'sec2', multi: false, kind: 'mc',
        prompt: 'For what value of <span class="math">x</span> does the graphed curve have a <strong>relative minimum</strong>?',
        svgPrompt: { kind: 'poly', coeffs: [0.3, 0.3, -2.1, -0.5], range: 5 },
        options: [
          { id: 'A', html: '<span class="math">x &approx; -1.9</span>' },
          { id: 'B', html: '<span class="math">x &approx; 1.2</span>' },
          { id: 'C', html: '<span class="math">x &approx; -2.1</span>' },
          { id: 'D', html: '<span class="math">x = 0</span>' }
        ],
        ans: ['B'],
        optionFeedback: {
          A: 'Near x = -1.9 is a hilltop (relative MAXIMUM), not a relative minimum.',
          B: 'Correct! The local valley (bottom turn) occurs near x = 1.2.',
          C: '-2.1 is the height (y-value) of the valley, not the x-value.',
          D: 'At x = 0 the curve is still descending toward the valley.'
        },
        explain: 'The local valley sits near x = 1.2.'
      },
      {
        num: 8, section: 'sec1', multi: false, kind: 'mc',
        prompt: 'True or false: The connected curve <span class="math">y = x<sup>2</sup> - 3</span> shown below is <strong>discrete</strong>.',
        svgPrompt: { kind: 'parabola', a: 1, b: 0, c: -3, range: 5 },
        options: [
          { id: 'A', html: 'True' },
          { id: 'B', html: 'False' }
        ],
        ans: ['B'],
        optionFeedback: {
          A: 'A smooth unbroken parabola has no gaps between points, so it is continuous, NOT discrete.',
          B: 'Correct! False—this unbroken curve is continuous.'
        },
        explain: 'Unbroken curves are continuous, so "discrete" is False.'
      },
      {
        num: 9, section: 'sec3', multi: false, kind: 'mc', graphOptions: true,
        prompt: 'Select the graph of <span class="math">2y &le; 6x - 4</span>.',
        options: [
          { id: 'A', svg: { kind: 'linearIneq', m: 3, b: -2, dashed: false, shade: 'below', range: 5 } },
          { id: 'B', svg: { kind: 'linearIneq', m: 3, b: -2, dashed: true, shade: 'below', range: 5 } },
          { id: 'C', svg: { kind: 'linearIneq', m: 3, b: -2, dashed: false, shade: 'above', range: 5 } },
          { id: 'D', svg: { kind: 'linearIneq', m: 3, b: -4, dashed: false, shade: 'below', range: 5 } }
        ],
        ans: ['A'],
        optionFeedback: {
          A: 'Correct! y ≤ 3x - 2 has a solid line (≤), slope 3, y-intercept -2, and shades below.',
          B: '≤ includes the equal bar, so the boundary must be SOLID.',
          C: 'Test (0, 0): 0 ≤ -4 is FALSE, so shade BELOW (away from (0, 0)), not above.',
          D: 'Divide -4 by 2 as well (-4/2 = -2).'
        },
        explain: 'y ≤ 3x - 2 is solid and shaded below.'
      },
      {
        num: 10, section: 'sec2', multi: true, kind: 'mc',
        prompt: 'Which key features describe <span class="math">f(x) = -(x + 1)<sup>2</sup> + 4</span> shown below? Select all that apply.',
        svgPrompt: { kind: 'parabola', a: -1, b: -2, c: 3, range: 5, points: [{x:-1,y:4,color:'#4F46E5'}] },
        options: [
          { id: 'A', html: '<span class="math">f(x)</span> has x-intercepts at <span class="math">(-3, 0)</span> and <span class="math">(1, 0)</span>.' },
          { id: 'B', html: 'As <span class="math">x &rarr; -&infin;, f(x) &rarr; -&infin;</span> and as <span class="math">x &rarr; &infin;, f(x) &rarr; -&infin;</span>.' },
          { id: 'C', html: '<span class="math">f(x)</span> has a maximum value of <span class="math">-1</span>.' },
          { id: 'D', html: '<span class="math">f(x)</span> has a y-intercept at <span class="math">(0, 3)</span>.' },
          { id: 'E', html: '<span class="math">f(x)</span> has a maximum value of <span class="math">4</span>.' }
        ],
        ans: ['A', 'B', 'D', 'E'],
        optionFeedback: {
          A: 'Correct! Setting -(x + 1)² + 4 = 0 yields x = -3 and x = 1.',
          B: 'Correct! Opening downward sends both arms to -∞.',
          C: '-1 is the x-coordinate of the vertex; the maximum value is y = 4.',
          D: 'Correct! f(0) = -(1)² + 4 = 3 → (0, 3).',
          E: 'Correct! Peak height at (-1, 4) is y = 4.'
        },
        explain: 'x-intercepts (-3,0) and (1,0), both ends → -∞, y-int (0,3), and maximum value 4.'
      },
      {
        num: 11, section: 'sec2', multi: false, kind: 'mc',
        prompt: 'What type of symmetry does the cubic graph below exhibit?',
        svgPrompt: { kind: 'poly', coeffs: [-0.35, 0, 1.4, 0], range: 5 },
        options: [
          { id: 'A', html: 'odd symmetry (point symmetry)' },
          { id: 'B', html: 'even symmetry (line symmetry)' },
          { id: 'C', html: 'Both odd and even' },
          { id: 'D', html: 'No symmetry' }
        ],
        ans: ['A'],
        optionFeedback: {
          A: 'Correct! Rotating 180° around (0, 0) maps the graph onto itself.',
          B: 'Folding across the y-axis flips the peaks upside down, so it is not even.',
          C: 'Only f(x) = 0 has both symmetries.',
          D: 'Every point (x, y) pairs with (-x, -y) across the origin.'
        },
        explain: '180° rotational symmetry around (0, 0) is odd symmetry.'
      },
      {
        num: 12, section: 'sec3', multi: true, kind: 'mc',
        prompt: 'Select ALL points contained in the shaded region of <span class="math">5x + 10 &gt; 2y</span>.',
        options: [
          { id: 'A', html: '(0, 0)' },
          { id: 'B', html: '(-2, 0)' },
          { id: 'C', html: '(1, 4)' },
          { id: 'D', html: '(-4, 2)' },
          { id: 'E', html: '(0, 6)' }
        ],
        ans: ['A', 'C'],
        optionFeedback: {
          A: 'Correct! 5(0) + 10 > 2(0) gives 10 > 0 (TRUE).',
          B: 'At (-2, 0): 0 > 0 is FALSE (strict > excludes boundary points).',
          C: 'Correct! 5(1) + 10 > 2(4) gives 15 > 8 (TRUE).',
          D: 'At (-4, 2): -20 + 10 > 4 gives -10 > 4 (FALSE).',
          E: 'At (0, 6): 10 > 12 is FALSE.'
        },
        explain: 'Only (0, 0) and (1, 4) satisfy 5x + 10 > 2y.'
      },
      {
        num: 13, section: 'sec1', multi: false, kind: 'mc',
        prompt: 'Find the Domain and Range of the upward ray starting at closed point <span class="math">(2, -3)</span> and passing through <span class="math">(5, 3)</span>.',
        options: [
          { id: 'A', html: 'Domain: <span class="math">{x | x &ge; 2}</span>, <span class="math">[2, &infin;)</span>; Range: <span class="math">{y | y &ge; -3}</span>, <span class="math">[-3, &infin;)</span>' },
          { id: 'B', html: 'Domain: <span class="math">{x | x &isin; &#8477;}</span>, <span class="math">(-&infin;, &infin;)</span>; Range: <span class="math">{y | y &isin; &#8477;}</span>, <span class="math">(-&infin;, &infin;)</span>' },
          { id: 'C', html: 'Domain: <span class="math">{x | x &ge; -3}</span>, <span class="math">[-3, &infin;)</span>; Range: <span class="math">{y | y &ge; 2}</span>, <span class="math">[2, &infin;)</span>' },
          { id: 'D', html: 'Domain: <span class="math">{x | x &gt; 2}</span>, <span class="math">(2, &infin;)</span>; Range: <span class="math">{y | y &gt; -3}</span>, <span class="math">(-3, &infin;)</span>' }
        ],
        ans: ['A'],
        optionFeedback: {
          A: 'Correct! The ray begins at closed endpoint (2, -3) and continues right and up forever.',
          B: 'A ray has a starting endpoint, so it does not extend to -∞.',
          C: 'You swapped Domain (x ≥ 2) and Range (y ≥ -3)!',
          D: 'Because the endpoint (2, -3) is CLOSED, use ≥ and brackets [ ].'
        },
        explain: 'Closed endpoint (2, -3) going right and up gives Domain [2, ∞) and Range [-3, ∞).'
      },
      {
        num: 14, section: 'sec1', multi: false, kind: 'mc',
        prompt: 'A student plots the number of bicycles rented vs. daily profit for 1, 2, 3, 4, and 5 bicycles as separate points. Is this graph discrete or continuous?',
        options: [
          { id: 'A', html: 'Discrete' },
          { id: 'B', html: 'Continuous' },
          { id: 'C', html: 'Both discrete and continuous' },
          { id: 'D', html: 'Neither discrete nor continuous' }
        ],
        ans: ['A'],
        optionFeedback: {
          A: 'Correct! Whole-number counts plotted as separate dots are discrete.',
          B: 'Continuous graphs allow fractional inputs and unbroken lines.',
          C: 'Separate points cannot be continuous.',
          D: 'Separate points are discrete.'
        },
        explain: 'Countable whole-number bike rentals form a discrete graph.'
      },
      {
        num: 15, section: 'sec3', multi: false, kind: 'mc',
        prompt: 'Describe the translation from <span class="math">y = x<sup>2</sup></span> to <span class="math">y = (x - 8)<sup>2</sup></span>.',
        options: [
          { id: 'A', html: 'right 8 units' },
          { id: 'B', html: 'left 8 units' },
          { id: 'C', html: 'up 8 units' },
          { id: 'D', html: 'down 8 units' }
        ],
        ans: ['A'],
        optionFeedback: {
          A: 'Correct! Subtracting 8 inside (x - 8)² shifts RIGHT 8 units.',
          B: 'Left 8 would be (x + 8)².',
          C: 'Up 8 would be x² + 8.',
          D: 'Down 8 would be x² - 8.'
        },
        explain: '(x - 8)² shifts the parent parabola right 8 units.'
      },
      {
        num: 16, section: 'sec3', multi: false, kind: 'mc', graphOptions: true,
        prompt: 'Select the graph of <span class="math">h(x) = { 2 if x &le; -1;  -x + 3 if x &gt; 1 }</span>.',
        options: [
          {
            id: 'A',
            svg: {
              kind: 'piecewise', range: 5,
              pieces: [
                { m: 0, b: 2, xMin: -5, xMax: -1, closedEnd: true },
                { m: -1, b: 3, xMin: 1, xMax: 5, openStart: true }
              ]
            }
          },
          {
            id: 'B',
            svg: {
              kind: 'piecewise', range: 5,
              pieces: [
                { m: 0, b: 2, xMin: -5, xMax: -1, openEnd: true },
                { m: -1, b: 3, xMin: 1, xMax: 5, closedStart: true }
              ]
            }
          },
          {
            id: 'C',
            svg: {
              kind: 'piecewise', range: 5,
              pieces: [
                { m: 0, b: -2, xMin: -5, xMax: -1, closedEnd: true },
                { m: -1, b: 3, xMin: 1, xMax: 5, openStart: true }
              ]
            }
          },
          {
            id: 'D',
            svg: {
              kind: 'piecewise', range: 5,
              pieces: [
                { m: 0, b: 2, xMin: -5, xMax: -1, closedEnd: true },
                { m: 1, b: 1, xMin: 1, xMax: 5, openStart: true }
              ]
            }
          }
        ],
        ans: ['A'],
        optionFeedback: {
          A: 'Correct! Closed dot at (-1, 2) extending left, and open dot at (1, 2) sloping down with slope -1.',
          B: 'Open and closed circles are swapped! x ≤ -1 is closed; x > 1 is open.',
          C: 'The left constant piece should be at y = +2, not y = -2.',
          D: 'The right line should have slope -1 (-x + 3), not +1.'
        },
        explain: 'Closed dot at (-1, 2) left; open dot at (1, 2) with slope -1 right.'
      },
      {
        num: 17, section: 'sec2', multi: false, kind: 'mc',
        prompt: 'Describe the end behavior of <span class="math">f(x) = 0.25x<sup>3</sup> - 1.5x</span>.',
        svgPrompt: { kind: 'poly', coeffs: [0.35, 0, -1.4, 0], range: 5 },
        options: [
          { id: 'A', html: 'As <span class="math">x &rarr; -&infin;, y &rarr; &infin;</span> and as <span class="math">x &rarr; &infin;, y &rarr; -&infin;</span>' },
          { id: 'B', html: 'As <span class="math">x &rarr; -&infin;, y &rarr; -&infin;</span> and as <span class="math">x &rarr; &infin;, y &rarr; &infin;</span>' },
          { id: 'C', html: 'As <span class="math">x &rarr; -&infin;, y &rarr; -&infin;</span> and as <span class="math">x &rarr; &infin;, y &rarr; -&infin;</span>' },
          { id: 'D', html: 'As <span class="math">x &rarr; -&infin;, y &rarr; &infin;</span> and as <span class="math">x &rarr; &infin;, y &rarr; &infin;</span>' }
        ],
        ans: ['B'],
        optionFeedback: {
          A: 'You reversed the left and right ends.',
          B: 'Correct! Left arrow falls to -∞; right arrow rises to +∞.',
          C: 'Right arrow points UP (+∞), not down.',
          D: 'Left arrow points DOWN (-∞), not up.'
        },
        explain: 'As x → -∞, y → -∞ and as x → ∞, y → ∞.'
      },
      {
        num: 18, section: 'sec3', multi: false, kind: 'mc',
        prompt: 'Describe ALL transformations of <span class="math">f(x) = |x|</span> to produce <span class="math">g(x) = 5|x + 3| - 6</span>.',
        options: [
          { id: 'A', html: 'Vertical stretch by 5, left 3, down 6' },
          { id: 'B', html: 'Vertical stretch by 5, right 3, down 6' },
          { id: 'C', html: 'Reflect over x-axis, stretch by 5, left 3, down 6' },
          { id: 'D', html: 'Vertical shrink by 5, left 3, up 6' }
        ],
        ans: ['A'],
        optionFeedback: {
          A: 'Correct! Factor 5 stretches vertically, (x + 3) shifts left 3, and -6 shifts down 6.',
          B: '(x + 3) shifts LEFT 3, not right 3.',
          C: 'Leading 5 is positive, so there is no reflection across the x-axis.',
          D: '5 > 1 is a stretch (not shrink), and -6 shifts down (not up).'
        },
        explain: 'Vertical stretch by 5, left 3, down 6.'
      },
      {
        num: 19, section: 'sec2', multi: false, kind: 'mc',
        prompt: 'For <span class="math">f(x) = -(x + 3)<sup>2</sup> + 1</span> (vertex <span class="math">(-3, 1)</span>), identify its <strong>Range</strong> and <strong>decreasing interval</strong>.',
        options: [
          { id: 'A', html: 'Range: <span class="math">(-&infin;, 1]</span>; Decreasing: <span class="math">(-3, &infin;)</span>' },
          { id: 'B', html: 'Range: <span class="math">[1, &infin;)</span>; Decreasing: <span class="math">(-&infin;, -3)</span>' },
          { id: 'C', html: 'Range: <span class="math">(-&infin;, -3]</span>; Decreasing: <span class="math">(1, &infin;)</span>' },
          { id: 'D', html: 'Range: <span class="math">(-&infin;, 1]</span>; Decreasing: <span class="math">(-&infin;, -3)</span>' }
        ],
        ans: ['A'],
        optionFeedback: {
          A: 'Correct! Opens downward from peak y = 1 ((-∞, 1]) and decreases to the right of x = -3 ((-3, ∞)).',
          B: 'Since a = -1 < 0 opens downward, Range goes down from 1 ((-∞, 1]).',
          C: 'You swapped x = -3 and y = 1.',
          D: 'To the left of x = -3, a downward parabola is INCREASING up toward the peak.'
        },
        explain: 'Range (-∞, 1]; decreasing on (-3, ∞).'
      },
      {
        num: 20, section: 'sec3', multi: false, kind: 'mc', graphOptions: true,
        prompt: 'Select the graph of <span class="math">f(x) = { x + 3 if x &lt; -1;  -' + frac('1', '2') + 'x + 1 if x &ge; 2 }</span>.',
        options: [
          {
            id: 'A',
            svg: {
              kind: 'piecewise', range: 5,
              pieces: [
                { m: 1, b: 3, xMin: -5, xMax: -1, openEnd: true },
                { m: -0.5, b: 1, xMin: 2, xMax: 5, closedStart: true }
              ]
            }
          },
          {
            id: 'B',
            svg: {
              kind: 'piecewise', range: 5,
              pieces: [
                { m: 1, b: 3, xMin: -5, xMax: -1, closedEnd: true },
                { m: -0.5, b: 1, xMin: 2, xMax: 5, openStart: true }
              ]
            }
          },
          {
            id: 'C',
            svg: {
              kind: 'piecewise', range: 5,
              pieces: [
                { m: -1, b: 1, xMin: -5, xMax: -1, openEnd: true },
                { m: -0.5, b: 1, xMin: 2, xMax: 5, closedStart: true }
              ]
            }
          },
          {
            id: 'D',
            svg: {
              kind: 'piecewise', range: 5,
              pieces: [
                { m: 1, b: 3, xMin: -5, xMax: -1, openEnd: true },
                { m: 0.5, b: -1, xMin: 2, xMax: 5, closedStart: true }
              ]
            }
          }
        ],
        ans: ['A'],
        optionFeedback: {
          A: 'Correct! x + 3 ends with an OPEN dot at (-1, 2) with slope +1, and -½x + 1 starts with a CLOSED dot at (2, 0) with slope -½.',
          B: 'Open and closed circles are swapped!',
          C: 'The left branch has wrong slope (-1 instead of +1).',
          D: 'The right branch slopes upward (+½) instead of downward (-½).'
        },
        explain: 'Open dot at (-1, 2) with slope 1 left; closed dot at (2, 0) with slope -1/2 right.'
      }
    ]
  }
};
