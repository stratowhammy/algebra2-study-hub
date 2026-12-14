// Module 4: Polynomials & Polynomial Functions
// 100% original questions modeled on Mod 4 skills (ZERO verbatim overlap with Algebra 2 - Mod 4.pdf)
// Every MC item includes error-derived distractors and prepared optionFeedback pointers.

export const MOD4 = {
  id: 'mod4',
  number: 4,
  title: 'Module 4: Polynomials & Polynomial Functions',
  shortTitle: 'Polynomials',
  subtitle: 'Classifying polynomials, end behavior, zeros & turning points, polynomial arithmetic (+, -, ×), and synthetic/long division.',
  topTraps: [
    { title: 'Put Terms in Standard Order First', desc: 'Always find the HIGHEST exponent term (leading term), even if it is written in the middle!' },
    { title: 'Distribute the Minus Sign', desc: 'When subtracting polynomials, flip the sign of EVERY term inside the second parentheses.' },
    { title: 'Multiply Exponents by Adding', desc: 'Remember xᵃ · xᵇ = xᵃ⁺ᵇ (do not multiply exponents or drop terms).' },
    { title: 'Missing 0-Placeholders in Division', desc: 'If a power of x is missing (like 0x), put 0 in synthetic/long division!' },
    { title: 'Max Turning Points = Degree - 1', desc: 'A degree n polynomial can have at most n - 1 turning points.' }
  ],
  checklistItems: [
    'Classify polynomials by degree (constant, linear, quadratic, cubic, quartic, quintic) and term count',
    'Determine end behavior from the leading term (even/odd degree + positive/negative sign)',
    'Find real solutions (x-intercepts) and max turning points (n - 1)',
    'Add, subtract (distributing negatives), and multiply polynomials without missing terms',
    'Divide polynomials using synthetic division (with 0 placeholders) and long division'
  ],
  sections: [
    {
      id: 'sec1',
      title: '01 · Classification, End Behavior, Zeros & Turning Points',
      subtitle: 'Classify polynomials, read leading-term end behavior, zeros, and turning points.',
      concepts: [
        { id: 'c1_class', label: '1. Degree & Term Names', manipId: 'm4_classify', qIds: ['m4p1_1', 'm4p1_2', 'm4p1_3'] },
        { id: 'c1_end', label: '2. End Behavior & Turning Pts', manipId: 'm4_endbehavior', qIds: ['m4p1_4', 'm4p1_5', 'm4p1_6'] }
      ],
      practice: [
        {
          id: 'm4p1_1', tag: 'Classify Polynomial',
          prompt: 'Classify <span class="math">p(x) = -7x<sup>3</sup> + 5</span> by degree and number of terms.',
          type: 'multi_input',
          fields: [
            { key: 'deg', label: 'Degree name', kind: 'select', options: ['', 'linear', 'quadratic', 'cubic', 'quartic'], ans: 'cubic' },
            { key: 'terms', label: 'Term name', kind: 'select', options: ['', 'monomial', 'binomial', 'trinomial'], ans: 'binomial' }
          ],
          hint: 'Highest exponent 3 = cubic; 2 terms = binomial.',
          explain: '-7x³ + 5 is a cubic binomial.'
        },
        {
          id: 'm4p1_2', tag: 'Standard Form Degree',
          prompt: 'For <span class="math">f(x) = 4x<sup>2</sup> - 5x<sup>4</sup> + 2x - 8</span>, identify the leading coefficient and degree.',
          type: 'multi_input',
          fields: [
            { key: 'deg', label: 'Degree', placeholder: '4', ans: 4 },
            { key: 'lc', label: 'Leading coefficient', placeholder: '-5', ans: -5 }
          ],
          hint: 'Reorder from highest exponent to lowest: -5x⁴ + 4x² + 2x - 8.',
          explain: 'Degree is 4 and leading coefficient is -5.'
        },
        {
          id: 'm4p1_3', tag: 'Spot Polynomial Types',
          prompt: 'Identify <span class="math">q(x) = 6x<sup>2</sup> - 9x + 2</span>.',
          type: 'multi_input',
          fields: [
            { key: 'name', label: 'Classification', kind: 'select', options: ['', 'quadratic trinomial', 'cubic binomial', 'quadratic binomial', 'linear trinomial'], ans: 'quadratic trinomial' }
          ],
          hint: 'Degree 2 = quadratic; 3 terms = trinomial.',
          explain: '6x² - 9x + 2 is a quadratic trinomial.'
        },
        {
          id: 'm4p1_4', tag: 'End Behavior (Out-of-Order)',
          prompt: 'For <span class="math">f(x) = 3x<sup>2</sup> - 4x<sup>3</sup> + 7</span>, identify the end behavior.',
          type: 'multi_input',
          fields: [
            { key: 'left', label: 'Left end (x → -∞)', kind: 'select', options: ['', 'Up (+∞)', 'Down (-∞)'], ans: 'Up (+∞)' },
            { key: 'right', label: 'Right end (x → +∞)', kind: 'select', options: ['', 'Up (+∞)', 'Down (-∞)'], ans: 'Down (-∞)' }
          ],
          hint: 'Leading term is -4x³ (odd degree, negative lead) → Up on left, Down on right.',
          explain: 'Odd degree + negative lead rises left and falls right.'
        },
        {
          id: 'm4p1_5', tag: 'Maximum Turning Points',
          prompt: 'What is the maximum number of turning points for a polynomial of degree <span class="math">7</span>?',
          type: 'multi_input',
          fields: [{ key: 'tp', label: 'Max turning points', placeholder: '6', ans: 6 }],
          hint: 'Max turning points = degree - 1.',
          explain: '7 - 1 = 6 turning points.'
        },
        {
          id: 'm4p1_6', tag: 'Real Zeros from Graph',
          prompt: 'A cubic graph crosses the x-axis at <span class="math">-3</span>, <span class="math">0</span>, and <span class="math">2</span>. Enter its three real solutions.',
          type: 'multi_input',
          fields: [
            { key: 'r1', label: 'Smallest', placeholder: '-3', ans: -3 },
            { key: 'r2', label: 'Middle', placeholder: '0', ans: 0 },
            { key: 'r3', label: 'Largest', placeholder: '2', ans: 2 }
          ],
          hint: 'Real solutions are the x-coordinates of the x-intercepts.',
          explain: 'x = -3, 0, and 2.'
        }
      ],
      quiz: [
        {
          id: 'm4q1_1', multi: false, kind: 'mc',
          prompt: 'Describe the end behavior of <span class="math">f(x) = 5x<sup>2</sup> - 2x<sup>3</sup> + 4x - 1</span>.',
          options: [
            { id: 'A', html: 'Left: Up (&uarr;), Right: Down (&darr;)' },
            { id: 'B', html: 'Left: Down (&darr;), Right: Up (&uarr;)' },
            { id: 'C', html: 'Left: Up (&uarr;), Right: Up (&uarr;)' },
            { id: 'D', html: 'Left: Down (&darr;), Right: Down (&darr;)' }
          ],
          ans: ['A'],
          optionFeedback: {
            A: 'Correct! Put in standard order first: leading term is -2x³ (odd degree, negative lead), so left rises and right falls.',
            B: 'Down-left / Up-right is for a POSITIVE odd leading term (+x³); here -2x³ is negative.',
            C: 'You looked at the first written term 5x² instead of the highest-power term -2x³!',
            D: 'Even negative (-x²) falls on both ends; degree 3 goes in opposite directions.'
          },
          explain: 'Highest-degree term is -2x³ (odd, negative) → Left Up, Right Down.'
        },
        {
          id: 'm4q1_2', multi: false, kind: 'mc',
          prompt: 'Describe the end behavior of <span class="math">g(x) = -4x<sup>4</sup> + 6x - x<sup>2</sup> + 9</span>.',
          options: [
            { id: 'A', html: 'Left: Down (&darr;), Right: Down (&darr;)' },
            { id: 'B', html: 'Left: Up (&uarr;), Right: Up (&uarr;)' },
            { id: 'C', html: 'Left: Up (&uarr;), Right: Down (&darr;)' },
            { id: 'D', html: 'Left: Down (&darr;), Right: Up (&uarr;)' }
          ],
          ans: ['A'],
          optionFeedback: {
            A: 'Correct! Leading term is -4x⁴ (even degree, negative lead), so both ends go down.',
            B: 'Both ends up happens only when the leading coefficient is POSITIVE (+4x⁴).',
            C: 'Even-degree polynomials always go the SAME direction on both ends.',
            D: 'Opposite ends only occur for odd degrees.'
          },
          explain: 'Leading term -4x⁴ has even degree 4 and negative lead → both ends down.'
        },
        {
          id: 'm4q1_3', multi: false, kind: 'mc',
          prompt: 'Which polynomial below is a <strong>cubic trinomial</strong>?',
          options: [
            { id: 'A', html: '<span class="math">p(x) = 3x<sup>3</sup> - 5x + 2</span>' },
            { id: 'B', html: '<span class="math">q(x) = 3x<sup>2</sup> - 5x + 2</span>' },
            { id: 'C', html: '<span class="math">r(x) = 3x<sup>3</sup> - 5x</span>' },
            { id: 'D', html: '<span class="math">s(x) = 4x<sup>4</sup> - 2x<sup>3</sup> + x</span>' }
          ],
          ans: ['A'],
          optionFeedback: {
            A: 'Correct! Degree 3 (cubic) and 3 terms (trinomial).',
            B: 'Degree 2 is a QUADRATIC trinomial, not cubic.',
            C: 'Degree 3 with 2 terms is a cubic BINOMIAL, not trinomial.',
            D: 'Highest exponent 4 makes this a QUARTIC trinomial.'
          },
          explain: '3x³ - 5x + 2 has degree 3 and 3 terms.'
        },
        {
          id: 'm4q1_4', multi: false, kind: 'mc',
          prompt: 'Classify <span class="math">m(x) = 9x<sup>4</sup> - 6</span>.',
          options: [
            { id: 'A', html: 'quartic binomial' },
            { id: 'B', html: 'quartic monomial' },
            { id: 'C', html: 'cubic binomial' },
            { id: 'D', html: 'quadratic binomial' }
          ],
          ans: ['A'],
          optionFeedback: {
            A: 'Correct! Degree 4 = quartic; 2 terms = binomial.',
            B: 'There are 2 terms (9x⁴ and -6), so it is a binomial, not monomial.',
            C: 'Degree 4 is quartic (cubic is degree 3).',
            D: 'Quadratic is degree 2, whereas degree 4 is quartic.'
          },
          explain: 'Degree 4 + 2 terms = quartic binomial.'
        },
        {
          id: 'm4q1_5', multi: false, kind: 'mc',
          prompt: 'What are the real solutions to the polynomial function <span class="math">f(x) = 0.25(x + 3)(x - 1)(x - 4)</span> graphed below?',
          svgPrompt: { kind: 'poly', coeffs: [0.25, -0.5, -2.75, 3], range: 5 },
          options: [
            { id: 'A', html: '<span class="math">x = -3, 1, and 4</span>' },
            { id: 'B', html: '<span class="math">x = -4, -1, and 3</span>' },
            { id: 'C', html: '<span class="math">x = 3</span>' },
            { id: 'D', html: '<span class="math">x = -2 and 2.8</span>' }
          ],
          ans: ['A'],
          optionFeedback: {
            A: 'Correct! Real solutions are the x-intercepts where the curve crosses the x-axis: -3, 1, and 4.',
            B: 'You flipped the signs of the x-intercepts!',
            C: '(0, 3) is the y-intercept, not the x-intercept solutions.',
            D: 'Those are near the turning points (local max/min), not the x-intercepts!'
          },
          explain: 'The curve crosses the x-axis at x = -3, 1, and 4.'
        },
        {
          id: 'm4q1_6', multi: false, kind: 'mc',
          prompt: 'What is the maximum number of turning points possible for a polynomial function with <strong>degree 6</strong>?',
          options: [
            { id: 'A', html: '5' },
            { id: 'B', html: '6' },
            { id: 'C', html: '7' },
            { id: 'D', html: '4' }
          ],
          ans: ['A'],
          optionFeedback: {
            A: 'Correct! A degree n polynomial has at most n - 1 turning points: 6 - 1 = 5.',
            B: '6 is the maximum number of ZEROS/roots, not turning points (turning points = n - 1).',
            C: 'Subtract 1 from degree (6 - 1 = 5), do not add 1.',
            D: '6 - 1 = 5, not 4.'
          },
          explain: 'Max turning points = n - 1 = 6 - 1 = 5.'
        },
        {
          id: 'm4q1_7', multi: false, kind: 'mc',
          prompt: 'Describe the end behavior of <span class="math">h(x) = 2x<sup>5</sup> - 8x<sup>3</sup> + x</span>.',
          options: [
            { id: 'A', html: 'Left: Down (&darr;), Right: Up (&uarr;)' },
            { id: 'B', html: 'Left: Up (&uarr;), Right: Down (&darr;)' },
            { id: 'C', html: 'Left: Up (&uarr;), Right: Up (&uarr;)' },
            { id: 'D', html: 'Left: Down (&darr;), Right: Down (&darr;)' }
          ],
          ans: ['A'],
          optionFeedback: {
            A: 'Correct! Odd degree (5) + positive leading coefficient (+2) → falls left, rises right.',
            B: 'Up-left / Down-right requires a NEGATIVE leading coefficient.',
            C: 'Same-direction ends happen only for EVEN degrees.',
            D: 'Same-direction ends happen only for EVEN degrees.'
          },
          explain: 'Odd degree + positive lead → Left Down, Right Up.'
        },
        {
          id: 'm4q1_8', multi: false, kind: 'mc',
          prompt: 'Which polynomial has degree 3 and leading coefficient -8?',
          options: [
            { id: 'A', html: '<span class="math">4x<sup>2</sup> - 8x<sup>3</sup> + 5</span>' },
            { id: 'B', html: '<span class="math">-8x + 3x<sup>2</sup> + 1</span>' },
            { id: 'C', html: '<span class="math">-8x<sup>4</sup> + 2x<sup>3</sup></span>' },
            { id: 'D', html: '<span class="math">3x<sup>3</sup> - 8</span>' }
          ],
          ans: ['A'],
          optionFeedback: {
            A: 'Correct! Written in standard form, -8x³ + 4x² + 5 has degree 3 and leading coefficient -8.',
            B: 'Highest exponent here is 2 (quadratic), not 3.',
            C: 'Highest exponent here is 4 (degree 4), not 3.',
            D: 'Leading coefficient is +3, while -8 is the constant term.'
          },
          explain: '-8x³ is the highest-degree term in 4x² - 8x³ + 5.'
        },
        {
          id: 'm4q1_9', multi: false, kind: 'mc',
          prompt: 'If a polynomial graph has 4 turning points, what is the <strong>least possible degree</strong> it can have?',
          options: [
            { id: 'A', html: '5' },
            { id: 'B', html: '4' },
            { id: 'C', html: '3' },
            { id: 'D', html: '6' }
          ],
          ans: ['A'],
          optionFeedback: {
            A: 'Correct! Since turning points ≤ n - 1, 4 ≤ n - 1 means n ≥ 5.',
            B: 'A degree 4 polynomial can have at most 4 - 1 = 3 turning points.',
            C: 'A degree 3 polynomial can have at most 2 turning points.',
            D: 'Degree 6 works, but the LEAST possible degree for 4 turns is 5.'
          },
          explain: 'Minimum degree = turning points + 1 = 4 + 1 = 5.'
        },
        {
          id: 'm4q1_10', multi: false, kind: 'mc',
          prompt: 'Classify <span class="math">f(x) = -5x<sup>2</sup></span>.',
          options: [
            { id: 'A', html: 'quadratic monomial' },
            { id: 'B', html: 'quadratic binomial' },
            { id: 'C', html: 'linear monomial' },
            { id: 'D', html: 'quintic monomial' }
          ],
          ans: ['A'],
          optionFeedback: {
            A: 'Correct! Degree 2 = quadratic; 1 term = monomial.',
            B: 'There is only 1 term, so it is a monomial.',
            C: 'Exponent 2 is quadratic, not linear.',
            D: 'Quintic is degree 5, not coefficient -5!'
          },
          explain: 'Degree 2 and 1 term = quadratic monomial.'
        }
      ]
    },
    {
      id: 'sec2',
      title: '02 · Adding, Subtracting & Multiplying Polynomials',
      subtitle: 'Combine like terms, distribute minus signs, and multiply binomials/trinomials.',
      concepts: [
        { id: 'c2_addsub', label: '1. Add & Subtract', manipId: 'm4_polyops', qIds: ['m4p2_1', 'm4p2_2'] },
        { id: 'c2_mult', label: '2. Multiply Polynomials', manipId: 'm4_polymult', qIds: ['m4p2_3', 'm4p2_4', 'm4p2_5'] }
      ],
      practice: [
        {
          id: 'm4p2_1', tag: 'Add Unordered Polynomials',
          prompt: 'Simplify <span class="math">(4x<sup>3</sup> - 5x + 2x<sup>2</sup>) + (6x<sup>2</sup> - 3x + 7)</span>.',
          type: 'multi_input',
          fields: [
            { key: 'c3', label: 'x³ coeff', placeholder: '4', ans: 4 },
            { key: 'c2', label: 'x² coeff', placeholder: '8', ans: 8 },
            { key: 'c1', label: 'x coeff', placeholder: '-8', ans: -8 },
            { key: 'c0', label: 'constant', placeholder: '7', ans: 7 }
          ],
          hint: 'Match powers carefully: 4x³ + (2 + 6)x² + (-5 - 3)x + 7.',
          explain: '4x³ + 8x² - 8x + 7.'
        },
        {
          id: 'm4p2_2', tag: 'Subtract Polynomials',
          prompt: 'Simplify <span class="math">(5x<sup>3</sup> + 2x - 3) - (2x<sup>3</sup> + 4x<sup>2</sup> - 5x + 6)</span>.',
          type: 'multi_input',
          fields: [
            { key: 'c3', label: 'x³ coeff', placeholder: '3', ans: 3 },
            { key: 'c2', label: 'x² coeff', placeholder: '-4', ans: -4 },
            { key: 'c1', label: 'x coeff', placeholder: '7', ans: 7 },
            { key: 'c0', label: 'constant', placeholder: '-9', ans: -9 }
          ],
          hint: 'Flip every sign in the second group: -2x³ - 4x² + 5x - 6.',
          explain: '3x³ - 4x² + 7x - 9.'
        },
        {
          id: 'm4p2_3', tag: 'Monomial × Binomial',
          prompt: 'Simplify <span class="math">7x<sup>3</sup>(3x - 4)</span>.',
          type: 'multi_input',
          fields: [
            { key: 'c4', label: 'x⁴ coeff', placeholder: '21', ans: 21 },
            { key: 'c3', label: 'x³ coeff', placeholder: '-28', ans: -28 }
          ],
          hint: '7x³ · 3x = 21x⁴ and 7x³ · (-4) = -28x³.',
          explain: '21x⁴ - 28x³.'
        },
        {
          id: 'm4p2_4', tag: 'Binomial × Trinomial',
          prompt: 'Multiply <span class="math">(x + 2)(x<sup>2</sup> - 3x + 4)</span>.',
          type: 'multi_input',
          fields: [
            { key: 'c3', label: 'x³ coeff', placeholder: '1', ans: 1 },
            { key: 'c2', label: 'x² coeff', placeholder: '-1', ans: -1 },
            { key: 'c1', label: 'x coeff', placeholder: '-2', ans: -2 },
            { key: 'c0', label: 'constant', placeholder: '8', ans: 8 }
          ],
          hint: 'x³ - 3x² + 4x + 2x² - 6x + 8 → combine like terms.',
          explain: 'x³ - x² - 2x + 8.'
        },
        {
          id: 'm4p2_5', tag: 'Trinomial × Trinomial',
          prompt: 'Multiply <span class="math">(x<sup>2</sup> + 2x - 1)(x<sup>2</sup> - 2x + 3)</span>.',
          type: 'multi_input',
          fields: [
            { key: 'c4', label: 'x⁴ coeff', placeholder: '1', ans: 1 },
            { key: 'c3', label: 'x³ coeff', placeholder: '0', ans: 0 },
            { key: 'c2', label: 'x² coeff', placeholder: '-2', ans: -2 },
            { key: 'c1', label: 'x coeff', placeholder: '8', ans: 8 },
            { key: 'c0', label: 'constant', placeholder: '-3', ans: -3 }
          ],
          hint: 'x⁴ - 2x³ + 3x² + 2x³ - 4x² + 6x - x² + 2x - 3 → x⁴ - 2x² + 8x - 3.',
          explain: 'x⁴ - 2x² + 8x - 3 (the x³ terms cancel out!).'
        }
      ],
      quiz: [
        {
          id: 'm4q2_1', multi: false, kind: 'mc',
          prompt: 'Simplify <span class="math">(5x<sup>3</sup> - 3x + 2x<sup>2</sup>) + (8x<sup>2</sup> - 4x + 6)</span>.',
          options: [
            { id: 'A', html: '<span class="math">5x<sup>3</sup> + 10x<sup>2</sup> - 7x + 6</span>' },
            { id: 'B', html: '<span class="math">13x<sup>5</sup> - 7x<sup>2</sup> + 6</span>' },
            { id: 'C', html: '<span class="math">5x<sup>3</sup> + 5x<sup>2</sup> - 7x + 6</span>' },
            { id: 'D', html: '<span class="math">5x<sup>3</sup> + 10x<sup>2</sup> + x + 6</span>' }
          ],
          ans: ['A'],
          optionFeedback: {
            A: 'Correct! 5x³ + (2 + 8)x² + (-3 - 4)x + 6 = 5x³ + 10x² - 7x + 6.',
            B: 'Do not add exponents or combine unlike terms (5x³ and 8x² are not like terms).',
            C: 'Notice 2x² is written AFTER -3x in the first group; combine 2x² + 8x² = 10x², not -3x + 8x².',
            D: 'Sign error on x: -3x + (-4x) = -7x, not +x.'
          },
          explain: 'Combine matching powers: 5x³ + 10x² - 7x + 6.'
        },
        {
          id: 'm4q2_2', multi: false, kind: 'mc',
          prompt: 'Simplify <span class="math">(4x<sup>3</sup> + 2x - 5) - (x<sup>3</sup> + 3x<sup>2</sup> - 6x + 2)</span>.',
          options: [
            { id: 'A', html: '<span class="math">3x<sup>3</sup> - 3x<sup>2</sup> + 8x - 7</span>' },
            { id: 'B', html: '<span class="math">3x<sup>3</sup> + 3x<sup>2</sup> - 4x - 3</span>' },
            { id: 'C', html: '<span class="math">5x<sup>3</sup> + 3x<sup>2</sup> - 4x - 3</span>' },
            { id: 'D', html: '<span class="math">3x<sup>3</sup> - 3x<sup>2</sup> - 4x - 7</span>' }
          ],
          ans: ['A'],
          optionFeedback: {
            A: 'Correct! Distributing the minus gives -x³ - 3x² + 6x - 2 → 3x³ - 3x² + 8x - 7.',
            B: 'You subtracted only x³ and forgot to flip the signs on +3x², -6x, and +2!',
            C: 'You added instead of subtracting.',
            D: 'Sign error on -(-6x): subtracting -6x gives +6x, so 2x + 6x = 8x.'
          },
          explain: 'Distribute minus to all 4 terms: 3x³ - 3x² + 8x - 7.'
        },
        {
          id: 'm4q2_3', multi: false, kind: 'mc',
          prompt: 'Simplify <span class="math">(x + 2)(x<sup>2</sup> - 4x + 5)</span>.',
          options: [
            { id: 'A', html: '<span class="math">x<sup>3</sup> - 2x<sup>2</sup> - 3x + 10</span>' },
            { id: 'B', html: '<span class="math">x<sup>3</sup> - 4x + 10</span>' },
            { id: 'C', html: '<span class="math">x<sup>3</sup> + 2x<sup>2</sup> - 3x + 10</span>' },
            { id: 'D', html: '<span class="math">x<sup>3</sup> - 2x<sup>2</sup> + 13x + 10</span>' }
          ],
          ans: ['A'],
          optionFeedback: {
            A: 'Correct! x³ - 4x² + 5x + 2x² - 8x + 10 = x³ - 2x² - 3x + 10.',
            B: 'You multiplied only the first and last terms instead of distributing every term.',
            C: 'Combine -4x² + 2x² = -2x², not +2x².',
            D: 'Check 5x + 2(-4x) = 5x - 8x = -3x, not +13x.'
          },
          explain: 'x³ - 4x² + 5x + 2x² - 8x + 10 = x³ - 2x² - 3x + 10.'
        },
        {
          id: 'm4q2_4', multi: false, kind: 'mc',
          prompt: 'Simplify <span class="math">(x<sup>2</sup> + 2x + 1)(x<sup>2</sup> - 2x - 3)</span>.',
          options: [
            { id: 'A', html: '<span class="math">x<sup>4</sup> - 6x<sup>2</sup> - 8x - 3</span>' },
            { id: 'B', html: '<span class="math">x<sup>4</sup> - 2x<sup>2</sup> - 3</span>' },
            { id: 'C', html: '<span class="math">x<sup>4</sup> + 4x<sup>3</sup> - 6x<sup>2</sup> - 8x - 3</span>' },
            { id: 'D', html: '<span class="math">x<sup>4</sup> - 6x<sup>2</sup> + 4x - 3</span>' }
          ],
          ans: ['A'],
          optionFeedback: {
            A: 'Correct! x⁴ - 2x³ - 3x² + 2x³ - 4x² - 6x + x² - 2x - 3 = x⁴ - 6x² - 8x - 3.',
            B: 'You multiplied only corresponding vertical terms—use a 3×3 area box to get all 9 products!',
            C: 'Notice -2x³ + 2x³ = 0 (they cancel out instead of adding to 4x³).',
            D: 'Check the x terms: -6x - 2x = -8x, not +4x.'
          },
          explain: 'x⁴ - 6x² - 8x - 3.'
        },
        {
          id: 'm4q2_5', multi: false, kind: 'mc',
          prompt: 'Simplify <span class="math">9x<sup>3</sup>(3x - 5)</span>.',
          options: [
            { id: 'A', html: '<span class="math">27x<sup>4</sup> - 45x<sup>3</sup></span>' },
            { id: 'B', html: '<span class="math">27x<sup>3</sup> - 45x<sup>3</sup></span>' },
            { id: 'C', html: '<span class="math">27x<sup>4</sup> - 5</span>' },
            { id: 'D', html: '<span class="math">12x<sup>4</sup> - 45x<sup>3</sup></span>' }
          ],
          ans: ['A'],
          optionFeedback: {
            A: 'Correct! 9x³ · 3x = 27x⁴ and 9x³ · (-5) = -45x³.',
            B: 'Add exponents when multiplying x³ · x¹ = x⁴, not x³.',
            C: 'Distribute 9x³ to -5 as well (-45x³, not -5).',
            D: 'Multiply coefficients (9·3 = 27), don’t add them (9+3 = 12).'
          },
          explain: '9x³(3x - 5) = 27x⁴ - 45x³.'
        },
        {
          id: 'm4q2_6', multi: false, kind: 'mc',
          prompt: 'Simplify <span class="math">(3x<sup>2</sup> - 4x + 7) - (5x<sup>2</sup> - 4x - 2)</span>.',
          options: [
            { id: 'A', html: '<span class="math">-2x<sup>2</sup> + 9</span>' },
            { id: 'B', html: '<span class="math">-2x<sup>2</sup> - 8x + 5</span>' },
            { id: 'C', html: '<span class="math">8x<sup>2</sup> - 8x + 5</span>' },
            { id: 'D', html: '<span class="math">-2x<sup>2</sup> + 5</span>' }
          ],
          ans: ['A'],
          optionFeedback: {
            A: 'Correct! (3 - 5)x² + (-4 + 4)x + (7 + 2) = -2x² + 9.',
            B: 'Distribute minus to BOTH -4x and -2: -(-4x) = +4x and -(-2) = +2.',
            C: 'You added instead of subtracting.',
            D: '7 - (-2) = 7 + 2 = 9, not 5.'
          },
          explain: '3x² - 4x + 7 - 5x² + 4x + 2 = -2x² + 9.'
        },
        {
          id: 'm4q2_7', multi: false, kind: 'mc',
          prompt: 'Find the product <span class="math">(2x - 3)(3x<sup>2</sup> + x - 2)</span>.',
          options: [
            { id: 'A', html: '<span class="math">6x<sup>3</sup> - 7x<sup>2</sup> - 7x + 6</span>' },
            { id: 'B', html: '<span class="math">6x<sup>3</sup> - 11x<sup>2</sup> - 7x + 6</span>' },
            { id: 'C', html: '<span class="math">6x<sup>3</sup> - 7x<sup>2</sup> - x + 6</span>' },
            { id: 'D', html: '<span class="math">6x<sup>3</sup> - 7x<sup>2</sup> - 7x - 6</span>' }
          ],
          ans: ['A'],
          optionFeedback: {
            A: 'Correct! 6x³ + 2x² - 4x - 9x² - 3x + 6 = 6x³ - 7x² - 7x + 6.',
            B: 'Check x² terms: 2x² - 9x² = -7x², not -11x².',
            C: 'Check x terms: -4x - 3x = -7x, not -x.',
            D: '(-3)(-2) = +6, not -6.'
          },
          explain: '6x³ - 7x² - 7x + 6.'
        },
        {
          id: 'm4q2_8', multi: false, kind: 'mc',
          prompt: 'Multiply <span class="math">(2x + 5)<sup>2</sup></span>.',
          options: [
            { id: 'A', html: '<span class="math">4x<sup>2</sup> + 20x + 25</span>' },
            { id: 'B', html: '<span class="math">4x<sup>2</sup> + 25</span>' },
            { id: 'C', html: '<span class="math">4x<sup>2</sup> + 10x + 25</span>' },
            { id: 'D', html: '<span class="math">2x<sup>2</sup> + 20x + 25</span>' }
          ],
          ans: ['A'],
          optionFeedback: {
            A: 'Correct! (2x + 5)(2x + 5) = 4x² + 10x + 10x + 25 = 4x² + 20x + 25.',
            B: 'Do not forget the middle 20x term from 2(2x)(5)!',
            C: 'The middle term is 10x + 10x = 20x, not 10x.',
            D: 'Square 2 as well: (2x)² = 4x², not 2x².'
          },
          explain: '4x² + 20x + 25.'
        },
        {
          id: 'm4q2_9', multi: false, kind: 'mc',
          prompt: 'Simplify <span class="math">-4x<sup>2</sup>(2x<sup>2</sup> - 3x + 1)</span>.',
          options: [
            { id: 'A', html: '<span class="math">-8x<sup>4</sup> + 12x<sup>3</sup> - 4x<sup>2</sup></span>' },
            { id: 'B', html: '<span class="math">-8x<sup>4</sup> - 12x<sup>3</sup> - 4x<sup>2</sup></span>' },
            { id: 'C', html: '<span class="math">-8x<sup>4</sup> + 12x<sup>3</sup> + 1</span>' },
            { id: 'D', html: '<span class="math">-8x<sup>2</sup> + 12x<sup>3</sup> - 4x<sup>2</sup></span>' }
          ],
          ans: ['A'],
          optionFeedback: {
            A: 'Correct! Multiply coefficients and add exponents: -8x⁴ + 12x³ - 4x².',
            B: 'Sign error on (-4x²)(-3x): negative times negative is +12x³!',
            C: 'Multiply -4x² by +1 too (-4x²).',
            D: 'x² · x² = x⁴, not x².'
          },
          explain: '-8x⁴ + 12x³ - 4x².'
        },
        {
          id: 'm4q2_10', multi: false, kind: 'mc',
          prompt: 'What is the coefficient of <span class="math">x<sup>2</sup></span> in <span class="math">(x<sup>2</sup> - 3x + 4) + (2x<sup>3</sup> - x<sup>2</sup> + 5x)</span>?',
          options: [
            { id: 'A', html: '0' },
            { id: 'B', html: '2' },
            { id: 'C', html: '-1' },
            { id: 'D', html: '1' }
          ],
          ans: ['A'],
          optionFeedback: {
            A: 'Correct! 1x² + (-1x²) = 0x², so the x² coefficient is 0.',
            B: '2 is the coefficient of x³, not x².',
            C: 'Combine BOTH x² terms: +1x² - 1x² = 0.',
            D: 'Combine +1x² with -1x² from the second polynomial.'
          },
          explain: 'x² - x² = 0x².'
        }
      ]
    },
    {
      id: 'sec3',
      title: '03 · Polynomial Division (Synthetic & Long)',
      subtitle: 'Divide polynomials using synthetic division with 0-placeholders and long division.',
      concepts: [
        { id: 'c3_syn', label: '1. Synthetic Division', manipId: 'm4_synth', qIds: ['m4p3_1', 'm4p3_2', 'm4p3_3'] },
        { id: 'c3_long', label: '2. Long Division (Quadratic Divisor)', manipId: 'm4_longdiv', qIds: ['m4p3_4', 'm4p3_5'] }
      ],
      practice: [
        {
          id: 'm4p3_1', tag: 'Synthetic Division (Zero Remainder)',
          prompt: 'Divide <span class="math">(x<sup>3</sup> - 4x<sup>2</sup> + x + 6) / (x - 2)</span> using synthetic division.',
          type: 'multi_input',
          fields: [
            { key: 'c2', label: 'x² coeff', placeholder: '1', ans: 1 },
            { key: 'c1', label: 'x coeff', placeholder: '-2', ans: -2 },
            { key: 'c0', label: 'constant', placeholder: '-3', ans: -3 },
            { key: 'rem', label: 'Remainder', placeholder: '0', ans: 0 }
          ],
          hint: 'Use root +2 on [1, -4, 1, 6]: bring down 1, ×2=2 (-2), ×2=-4 (-3), ×2=-6 (0).',
          explain: 'Quotient is x² - 2x - 3 with remainder 0.'
        },
        {
          id: 'm4p3_2', tag: 'Missing Term Placeholder (0x)',
          prompt: 'Divide <span class="math">(2x<sup>3</sup> - 3x<sup>2</sup> + 5) / (x - 2)</span>. Don’t forget the <span class="math">0x</span> placeholder!',
          type: 'multi_input',
          fields: [
            { key: 'c2', label: 'x² coeff', placeholder: '2', ans: 2 },
            { key: 'c1', label: 'x coeff', placeholder: '1', ans: 1 },
            { key: 'c0', label: 'constant', placeholder: '2', ans: 2 },
            { key: 'rem', label: 'Remainder', placeholder: '9', ans: 9 }
          ],
          hint: 'Coefficients are [2, -3, 0, 5] with root +2: 2, 1, 2, remainder 9.',
          explain: '2x² + x + 2 + 9/(x - 2).'
        },
        {
          id: 'm4p3_3', tag: 'Divisor (x + k) Sign Flip',
          prompt: 'What number goes in the synthetic division box when dividing by <span class="math">(x + 3)</span>?',
          type: 'multi_input',
          fields: [{ key: 'root', label: 'Box value', placeholder: '-3', ans: -3 }],
          hint: 'Set divisor equal to 0: x + 3 = 0 → x = -3.',
          explain: 'Synthetic division uses the zero of (x + 3), which is -3.'
        },
        {
          id: 'm4p3_4', tag: 'Long Division by Quadratic',
          prompt: 'Divide <span class="math">(x<sup>3</sup> + 4x<sup>2</sup> + x - 4) / (x<sup>2</sup> + x - 2)</span>.',
          type: 'multi_input',
          fields: [
            { key: 'q1', label: 'Quotient x coeff', placeholder: '1', ans: 1 },
            { key: 'q0', label: 'Quotient constant', placeholder: '3', ans: 3 },
            { key: 'rem', label: 'Remainder', kind: 'select', options: ['', '2', '-2', '0', '4x + 2'], ans: '2' }
          ],
          hint: 'Subtract x(x²+x-2) = x³+x²-2x → 3x²+3x-4. Subtract 3(x²+x-2) = 3x²+3x-6 → remainder +2!',
          explain: 'x + 3 + 2/(x² + x - 2).'
        },
        {
          id: 'm4p3_5', tag: 'Check Quotient Remainder Form',
          prompt: 'Write the remainder of <span class="math">(x<sup>3</sup> + 2x<sup>2</sup> - 5x - 6) / (x<sup>2</sup> - x - 2)</span>.',
          type: 'multi_input',
          fields: [
            { key: 'q0', label: 'Quotient is x + ___', placeholder: '3', ans: 3 },
            { key: 'rem', label: 'Remainder (mx + b)', kind: 'select', options: ['', '0', '2x', '-2x', '6'], ans: '0' }
          ],
          hint: '(x + 3)(x² - x - 2) = x³ + 2x² - 5x - 6 exactly!',
          explain: 'Quotient is x + 3 with remainder 0.'
        }
      ],
      quiz: [
        {
          id: 'm4q3_1', multi: false, kind: 'mc',
          prompt: 'Divide <span class="math">(x<sup>3</sup> - 3x<sup>2</sup> - 6x + 8) / (x - 1)</span>.',
          options: [
            { id: 'A', html: '<span class="math">x<sup>2</sup> - 2x - 8</span>' },
            { id: 'B', html: '<span class="math">x<sup>2</sup> - 4x - 2 + [10/(x - 1)]</span>' },
            { id: 'C', html: '<span class="math">x<sup>2</sup> - 2x + 8</span>' },
            { id: 'D', html: '<span class="math">x<sup>2</sup> - 2x - 4</span>' }
          ],
          ans: ['A'],
          optionFeedback: {
            A: 'Correct! Synthetic division with +1 on [1, -3, -6, 8] gives [1, -2, -8, 0] → x² - 2x - 8.',
            B: 'Sign error on the divisor root: for (x - 1), use +1 in the box, NOT -1!',
            C: 'Sign error on the constant: -6 + (-2) = -8, not +8.',
            D: 'Check the multiplication step: (-2)(1) = -2, and -6 + (-2) = -8.'
          },
          explain: 'Synthetic division with +1 gives x² - 2x - 8 (remainder 0).'
        },
        {
          id: 'm4q3_2', multi: false, kind: 'mc',
          prompt: 'Divide <span class="math">(2x<sup>3</sup> - x<sup>2</sup> + 7) / (x - 1)</span>.',
          options: [
            { id: 'A', html: '<span class="math">2x<sup>2</sup> + x + 1 + [8/(x - 1)]</span>' },
            { id: 'B', html: '<span class="math">2x<sup>2</sup> + x + [8/(x - 1)]</span>' },
            { id: 'C', html: '<span class="math">2x<sup>2</sup> + x + 1 + [-8/(x - 1)]</span>' },
            { id: 'D', html: '<span class="math">2x<sup>2</sup> - 3x + [10/(x - 1)]</span>' }
          ],
          ans: ['A'],
          optionFeedback: {
            A: 'Correct! Don’t forget the 0x placeholder: [2, -1, 0, 7] with +1 gives [2, 1, 1 | 8] → 2x² + x + 1 + 8/(x - 1).',
            B: 'You forgot the 0 placeholder for the missing x term!',
            C: 'Remainder is 7 + 1 = +8, not -8.',
            D: 'Use +1 (not -1) for (x - 1) and include the 0x placeholder.'
          },
          explain: 'Using [2, -1, 0, 7] with root +1 yields 2x² + x + 1 + 8/(x - 1).'
        },
        {
          id: 'm4q3_3', multi: false, kind: 'mc',
          prompt: 'Divide <span class="math">(x<sup>3</sup> + 3x<sup>2</sup> - 2x - 4) / (x<sup>2</sup> + x - 2)</span>.',
          options: [
            { id: 'A', html: '<span class="math">x + 2 + [-2x/(x<sup>2</sup> + x - 2)]</span>' },
            { id: 'B', html: '<span class="math">x + 2</span>' },
            { id: 'C', html: '<span class="math">x + 2 + [2x/(x<sup>2</sup> + x - 2)]</span>' },
            { id: 'D', html: '<span class="math">x + 2 + [-4/(x<sup>2</sup> + x - 2)]</span>' }
          ],
          ans: ['A'],
          optionFeedback: {
            A: 'Correct! x(x²+x-2) = x³+x²-2x, leaving 2x²+0x-4; 2(x²+x-2) = 2x²+2x-4; subtracting gives remainder 0x - 2x = -2x!',
            B: 'There is a nonzero remainder: subtracting +2x from 0x leaves -2x.',
            C: 'Sign error subtracting in the final step: 0x - (+2x) = -2x, not +2x.',
            D: 'Notice -4 - (-4) = 0 (constants cancel), while 0x - 2x = -2x.'
          },
          explain: '(x + 2)(x² + x - 2) = x³ + 3x² - 4, so remainder is -2x.'
        },
        {
          id: 'm4q3_4', multi: false, kind: 'mc',
          prompt: 'Divide <span class="math">(4x<sup>3</sup> - 5x + 3) / (x + 2)</span>.',
          options: [
            { id: 'A', html: '<span class="math">4x<sup>2</sup> - 8x + 11 + [-19/(x + 2)]</span>' },
            { id: 'B', html: '<span class="math">4x<sup>2</sup> + 8x + 11 + [25/(x + 2)]</span>' },
            { id: 'C', html: '<span class="math">4x<sup>2</sup> - 13x + [29/(x + 2)]</span>' },
            { id: 'D', html: '<span class="math">4x<sup>2</sup> - 8x + 11 + [19/(x + 2)]</span>' }
          ],
          ans: ['A'],
          optionFeedback: {
            A: 'Correct! With 0x² placeholder [4, 0, -5, 3] and root -2: [4, -8, 11 | -19].',
            B: 'For (x + 2), put -2 (not +2) in the synthetic division box!',
            C: 'You forgot the 0x² placeholder between 4x³ and -5x.',
            D: 'Remainder sign error: 3 + (-22) = -19, not +19.'
          },
          explain: 'Coefficients [4, 0, -5, 3] with root -2 give 4x² - 8x + 11 - 19/(x + 2).'
        },
        {
          id: 'm4q3_5', multi: false, kind: 'mc',
          prompt: 'Divide <span class="math">(x<sup>3</sup> + 5x<sup>2</sup> + 6x) / (x + 3)</span>.',
          options: [
            { id: 'A', html: '<span class="math">x<sup>2</sup> + 2x</span>' },
            { id: 'B', html: '<span class="math">x<sup>2</sup> + 2x + 6</span>' },
            { id: 'C', html: '<span class="math">x<sup>2</sup> + 8x + 30</span>' },
            { id: 'D', html: '<span class="math">x<sup>2</sup> + 2</span>' }
          ],
          ans: ['A'],
          optionFeedback: {
            A: 'Correct! Include 0 constant: [1, 5, 6, 0] with -3 gives [1, 2, 0 | 0] → x² + 2x.',
            B: 'Notice 2(-3) + 6 = 0, so the constant term is 0, not 6.',
            C: 'Use -3 (not +3) for (x + 3).',
            D: '2 is the coefficient of x, not the constant term.'
          },
          explain: 'x(x + 2)(x + 3) / (x + 3) = x² + 2x.'
        },
        {
          id: 'm4q3_6', multi: false, kind: 'mc',
          prompt: 'What is the remainder when <span class="math">2x<sup>3</sup> - 5x<sup>2</sup> + 4x - 1</span> is divided by <span class="math">(x - 2)</span>?',
          options: [
            { id: 'A', html: '3' },
            { id: 'B', html: '-3' },
            { id: 'C', html: '-45' },
            { id: 'D', html: '1' }
          ],
          ans: ['A'],
          optionFeedback: {
            A: 'Correct! By Remainder Theorem / synthetic division with +2: 2(8) - 5(4) + 4(2) - 1 = 16 - 20 + 8 - 1 = 3.',
            B: 'Sign error adding -1 + 4 = +3, not -3.',
            C: 'Use +2 (not -2) for divisor (x - 2).',
            D: 'Recheck 16 - 20 + 8 - 1 = 3.'
          },
          explain: 'f(2) = 16 - 20 + 8 - 1 = 3.'
        },
        {
          id: 'm4q3_7', multi: false, kind: 'mc',
          prompt: 'Divide <span class="math">(x<sup>3</sup> - x<sup>2</sup> - 4x + 4) / (x<sup>2</sup> - 4)</span>.',
          options: [
            { id: 'A', html: '<span class="math">x - 1</span>' },
            { id: 'B', html: '<span class="math">x + 1</span>' },
            { id: 'C', html: '<span class="math">x - 1 + [8/(x<sup>2</sup> - 4)]</span>' },
            { id: 'D', html: '<span class="math">x - 1 + [-8x/(x<sup>2</sup> - 4)]</span>' }
          ],
          ans: ['A'],
          optionFeedback: {
            A: 'Correct! (x - 1)(x² - 4) = x³ - x² - 4x + 4 with remainder 0!',
            B: 'Sign error: subtracting (-1)x² requires -1, not +1.',
            C: 'Subtracting +4 from +4 gives remainder 0, not 8.',
            D: 'Subtracting -4x from -4x gives 0x, not -8x.'
          },
          explain: 'Quotient is x - 1 with remainder 0.'
        },
        {
          id: 'm4q3_8', multi: false, kind: 'mc',
          prompt: 'When setting up synthetic division for <span class="math">(5x<sup>4</sup> - 2x<sup>2</sup> + 8) / (x + 1)</span>, what row of dividend coefficients do you write?',
          options: [
            { id: 'A', html: '5, 0, -2, 0, 8' },
            { id: 'B', html: '5, -2, 8' },
            { id: 'C', html: '5, 0, -2, 8' },
            { id: 'D', html: '5, -2, 0, 8' }
          ],
          ans: ['A'],
          optionFeedback: {
            A: 'Correct! Both x³ and x terms are missing, so include 0 placeholders for BOTH: 5x⁴ + 0x³ - 2x² + 0x + 8.',
            B: 'You skipped both missing powers x³ and x!',
            C: 'You remembered 0x³ but forgot 0x.',
            D: 'You remembered 0x but forgot 0x³.'
          },
          explain: 'Include a 0 for every missing power: 5, 0, -2, 0, 8.'
        },
        {
          id: 'm4q3_9', multi: false, kind: 'mc',
          prompt: 'Divide <span class="math">(2x<sup>3</sup> + 7x<sup>2</sup> + 2x - 3) / (x + 3)</span>.',
          options: [
            { id: 'A', html: '<span class="math">2x<sup>2</sup> + x - 1</span>' },
            { id: 'B', html: '<span class="math">2x<sup>2</sup> + 13x + 41 + [120/(x + 3)]</span>' },
            { id: 'C', html: '<span class="math">2x<sup>2</sup> - x - 1</span>' },
            { id: 'D', html: '<span class="math">2x<sup>2</sup> + x + 1</span>' }
          ],
          ans: ['A'],
          optionFeedback: {
            A: 'Correct! Synthetic division with -3 on [2, 7, 2, -3] gives [2, 1, -1 | 0] → 2x² + x - 1.',
            B: 'Use -3 (not +3) for divisor (x + 3).',
            C: '7 + (-6) = +1, not -1.',
            D: '2 + (-3) = -1, not +1.'
          },
          explain: 'Synthetic division with -3 yields 2x² + x - 1.'
        },
        {
          id: 'm4q3_10', multi: false, kind: 'mc',
          prompt: 'If <span class="math">(x<sup>3</sup> - 5x<sup>2</sup> + 8x - 6) / (x - 3)</span> leaves remainder <span class="math">0</span>, what is the quotient?',
          options: [
            { id: 'A', html: '<span class="math">x<sup>2</sup> - 2x + 2</span>' },
            { id: 'B', html: '<span class="math">x<sup>2</sup> - 8x + 32</span>' },
            { id: 'C', html: '<span class="math">x<sup>2</sup> - 2x - 2</span>' },
            { id: 'D', html: '<span class="math">x<sup>2</sup> + 2x + 2</span>' }
          ],
          ans: ['A'],
          optionFeedback: {
            A: 'Correct! [1, -5, 8, -6] with +3 gives [1, -2, 2 | 0] → x² - 2x + 2.',
            B: 'Use +3 (not -3) for divisor (x - 3).',
            C: '8 + (-6) = +2, not -2.',
            D: '-5 + 3 = -2, not +2.'
          },
          explain: '(x - 3)(x² - 2x + 2) = x³ - 5x² + 8x - 6.'
        }
      ]
    }
  ],

  // Diagnostic Test: 14 questions matching Mod 4 Blueprint
  diagnostic: [
    {
      num: 1, section: 'sec1', multi: false, kind: 'mc',
      prompt: 'Describe the end behavior of <span class="math">f(x) = 3x<sup>2</sup> + 2x<sup>3</sup> - 5 + x</span>.',
      options: [
        { id: 'A', html: 'Left: Down (&darr;), Right: Up (&uarr;)' },
        { id: 'B', html: 'Left: Up (&uarr;), Right: Down (&darr;)' },
        { id: 'C', html: 'Left: Up (&uarr;), Right: Up (&uarr;)' },
        { id: 'D', html: 'Left: Down (&darr;), Right: Down (&darr;)' }
      ],
      ans: ['A'],
      optionFeedback: {
        A: 'Correct! Highest degree term is +2x³ (odd degree, positive lead) → falls left, rises right.',
        B: 'Up-left / Down-right is for a negative leading coefficient.',
        C: 'Look at 2x³ (not 3x²)—degree 3 goes in opposite directions.',
        D: 'Both down requires an even degree with negative lead.'
      },
      explain: 'Leading term +2x³ gives Left Down, Right Up.'
    },
    {
      num: 2, section: 'sec1', multi: false, kind: 'mc',
      prompt: 'Describe the end behavior of <span class="math">g(x) = 5x<sup>4</sup> - 3x + 2x<sup>2</sup> - 7</span>.',
      options: [
        { id: 'A', html: 'Left: Up (&uarr;), Right: Up (&uarr;)' },
        { id: 'B', html: 'Left: Down (&darr;), Right: Down (&darr;)' },
        { id: 'C', html: 'Left: Down (&darr;), Right: Up (&uarr;)' },
        { id: 'D', html: 'Left: Up (&uarr;), Right: Down (&darr;)' }
      ],
      ans: ['A'],
      optionFeedback: {
        A: 'Correct! Leading term +5x⁴ has even degree 4 and positive coefficient, so both ends go up.',
        B: 'Both down happens only when the leading coefficient is negative.',
        C: 'Opposite ends happen only for odd degrees.',
        D: 'Opposite ends happen only for odd degrees.'
      },
      explain: 'Even degree 4 + positive lead +5 → both ends up.'
    },
    {
      num: 3, section: 'sec1', multi: false, kind: 'mc',
      prompt: 'Which polynomial below is a <strong>cubic binomial</strong>?',
      options: [
        { id: 'A', html: '<span class="math">4x<sup>3</sup> - 9x</span>' },
        { id: 'B', html: '<span class="math">4x<sup>2</sup> - 9x + 1</span>' },
        { id: 'C', html: '<span class="math">4x<sup>3</sup></span>' },
        { id: 'D', html: '<span class="math">4x<sup>3</sup> - 9x + 1</span>' }
      ],
      ans: ['A'],
      optionFeedback: {
        A: 'Correct! Degree 3 (cubic) and 2 terms (binomial).',
        B: 'Degree 2 with 3 terms is a quadratic trinomial.',
        C: '1 term is a cubic monomial.',
        D: '3 terms is a cubic trinomial.'
      },
      explain: '4x³ - 9x has degree 3 and 2 terms.'
    },
    {
      num: 4, section: 'sec1', multi: false, kind: 'mc',
      prompt: 'Classify <span class="math">m(x) = -6x<sup>2</sup> + 4x - 9</span>.',
      options: [
        { id: 'A', html: 'quadratic trinomial' },
        { id: 'B', html: 'cubic trinomial' },
        { id: 'C', html: 'quadratic binomial' },
        { id: 'D', html: 'linear trinomial' }
      ],
      ans: ['A'],
      optionFeedback: {
        A: 'Correct! Degree 2 = quadratic; 3 terms = trinomial.',
        B: 'Cubic means degree 3, whereas highest power here is 2.',
        C: 'There are 3 terms, so it is a trinomial.',
        D: 'Linear is degree 1.'
      },
      explain: 'Degree 2 and 3 terms = quadratic trinomial.'
    },
    {
      num: 5, section: 'sec2', multi: false, kind: 'mc',
      prompt: 'Simplify <span class="math">(4x<sup>3</sup> - 5x + 2x<sup>2</sup>) + (9x<sup>2</sup> - 2x + 1)</span>.',
      options: [
        { id: 'A', html: '<span class="math">4x<sup>3</sup> + 11x<sup>2</sup> - 7x + 1</span>' },
        { id: 'B', html: '<span class="math">4x<sup>3</sup> + 4x<sup>2</sup> - 7x + 1</span>' },
        { id: 'C', html: '<span class="math">13x<sup>5</sup> - 7x + 1</span>' },
        { id: 'D', html: '<span class="math">4x<sup>3</sup> + 11x<sup>2</sup> - 3x + 1</span>' }
      ],
      ans: ['A'],
      optionFeedback: {
        A: 'Correct! 4x³ + (2 + 9)x² + (-5 - 2)x + 1.',
        B: 'Watch term order: combine 2x² + 9x² = 11x², not -5x + 9x².',
        C: 'Never add exponents or combine unlike powers when adding.',
        D: '-5x + (-2x) = -7x, not -3x.'
      },
      explain: '4x³ + 11x² - 7x + 1.'
    },
    {
      num: 6, section: 'sec2', multi: false, kind: 'mc',
      prompt: 'Simplify <span class="math">(3x<sup>3</sup> + 4x - 2) - (x<sup>3</sup> + 5x<sup>2</sup> - 3x + 7)</span>.',
      options: [
        { id: 'A', html: '<span class="math">2x<sup>3</sup> - 5x<sup>2</sup> + 7x - 9</span>' },
        { id: 'B', html: '<span class="math">2x<sup>3</sup> + 5x<sup>2</sup> + x + 5</span>' },
        { id: 'C', html: '<span class="math">4x<sup>3</sup> + 5x<sup>2</sup> + x + 5</span>' },
        { id: 'D', html: '<span class="math">2x<sup>3</sup> - 5x<sup>2</sup> + x - 9</span>' }
      ],
      ans: ['A'],
      optionFeedback: {
        A: 'Correct! Distribute minus: -x³ - 5x² + 3x - 7 → 2x³ - 5x² + 7x - 9.',
        B: 'Distribute the negative sign to ALL four terms in the second parentheses!',
        C: 'You added instead of subtracting.',
        D: 'Subtracting -3x gives +3x: 4x + 3x = 7x, not +x.'
      },
      explain: '2x³ - 5x² + 7x - 9.'
    },
    {
      num: 7, section: 'sec2', multi: false, kind: 'mc',
      prompt: 'Simplify <span class="math">(x + 3)(x<sup>2</sup> - 2x + 5)</span>.',
      options: [
        { id: 'A', html: '<span class="math">x<sup>3</sup> + x<sup>2</sup> - x + 15</span>' },
        { id: 'B', html: '<span class="math">x<sup>3</sup> - 2x + 15</span>' },
        { id: 'C', html: '<span class="math">x<sup>3</sup> - 5x<sup>2</sup> - x + 15</span>' },
        { id: 'D', html: '<span class="math">x<sup>3</sup> + x<sup>2</sup> + 11x + 15</span>' }
      ],
      ans: ['A'],
      optionFeedback: {
        A: 'Correct! x³ - 2x² + 5x + 3x² - 6x + 15 = x³ + x² - x + 15.',
        B: 'Distribute both x and 3 across all three terms of the trinomial.',
        C: '-2x² + 3x² = +1x², not -5x².',
        D: '5x - 6x = -x, not +11x.'
      },
      explain: 'x³ + x² - x + 15.'
    },
    {
      num: 8, section: 'sec2', multi: false, kind: 'mc',
      prompt: 'Simplify <span class="math">(x<sup>2</sup> + 3x + 2)(x<sup>2</sup> - x - 1)</span>.',
      options: [
        { id: 'A', html: '<span class="math">x<sup>4</sup> + 2x<sup>3</sup> - 2x<sup>2</sup> - 5x - 2</span>' },
        { id: 'B', html: '<span class="math">x<sup>4</sup> - 3x<sup>2</sup> - 2</span>' },
        { id: 'C', html: '<span class="math">x<sup>4</sup> + 2x<sup>3</sup> + 4x<sup>2</sup> - 5x - 2</span>' },
        { id: 'D', html: '<span class="math">x<sup>4</sup> + 2x<sup>3</sup> - 2x<sup>2</sup> - x - 2</span>' }
      ],
      ans: ['A'],
      optionFeedback: {
        A: 'Correct! x⁴ + (3 - 1)x³ + (-1 - 3 + 2)x² + (-3 - 2)x - 2 = x⁴ + 2x³ - 2x² - 5x - 2.',
        B: 'Multiply all 9 pairs in a 3×3 box, not just vertical pairs.',
        C: 'x² terms: -x² - 3x² + 2x² = -2x², not +4x².',
        D: 'x terms: -3x - 2x = -5x, not -x.'
      },
      explain: 'x⁴ + 2x³ - 2x² - 5x - 2.'
    },
    {
      num: 9, section: 'sec2', multi: false, kind: 'mc',
      prompt: 'Simplify <span class="math">8x<sup>3</sup>(3x - 2)</span>.',
      options: [
        { id: 'A', html: '<span class="math">24x<sup>4</sup> - 16x<sup>3</sup></span>' },
        { id: 'B', html: '<span class="math">24x<sup>3</sup> - 16x<sup>3</sup></span>' },
        { id: 'C', html: '<span class="math">24x<sup>4</sup> - 2</span>' },
        { id: 'D', html: '<span class="math">11x<sup>4</sup> - 16x<sup>3</sup></span>' }
      ],
      ans: ['A'],
      optionFeedback: {
        A: 'Correct! 8x³ · 3x = 24x⁴ and 8x³ · (-2) = -16x³.',
        B: 'Add exponents when multiplying: x³ · x = x⁴.',
        C: 'Distribute 8x³ to -2 as well (-16x³).',
        D: 'Multiply 8·3 = 24, do not add.'
      },
      explain: '24x⁴ - 16x³.'
    },
    {
      num: 10, section: 'sec3', multi: false, kind: 'mc',
      prompt: 'Divide <span class="math">(x<sup>3</sup> - 4x<sup>2</sup> + x + 6) / (x - 3)</span>.',
      options: [
        { id: 'A', html: '<span class="math">x<sup>2</sup> - x - 2</span>' },
        { id: 'B', html: '<span class="math">x<sup>2</sup> - 7x + 22 + [-60/(x - 3)]</span>' },
        { id: 'C', html: '<span class="math">x<sup>2</sup> - x + 2</span>' },
        { id: 'D', html: '<span class="math">x<sup>2</sup> - x - 4</span>' }
      ],
      ans: ['A'],
      optionFeedback: {
        A: 'Correct! [1, -4, 1, 6] with +3 gives [1, -1, -2 | 0] → x² - x - 2.',
        B: 'Use +3 (not -3) in the synthetic box for (x - 3).',
        C: '1 + (-3) = -2, not +2.',
        D: 'Check the constant term: 1 - 3 = -2.'
      },
      explain: 'x² - x - 2.'
    },
    {
      num: 11, section: 'sec3', multi: false, kind: 'mc',
      prompt: 'Divide <span class="math">(2x<sup>3</sup> + x<sup>2</sup> - 5) / (x - 1)</span>.',
      options: [
        { id: 'A', html: '<span class="math">2x<sup>2</sup> + 3x + 3 + [-2/(x - 1)]</span>' },
        { id: 'B', html: '<span class="math">2x<sup>2</sup> + 3x + [-2/(x - 1)]</span>' },
        { id: 'C', html: '<span class="math">2x<sup>2</sup> + 3x + 3 + [2/(x - 1)]</span>' },
        { id: 'D', html: '<span class="math">2x<sup>2</sup> - x + [-4/(x - 1)]</span>' }
      ],
      ans: ['A'],
      optionFeedback: {
        A: 'Correct! With 0x placeholder [2, 1, 0, -5] and +1: [2, 3, 3 | -2].',
        B: 'You forgot the 0x placeholder!',
        C: 'Remainder is -5 + 3 = -2, not +2.',
        D: 'Use +1 (not -1) for (x - 1) and include 0x.'
      },
      explain: '2x² + 3x + 3 - 2/(x - 1).'
    },
    {
      num: 12, section: 'sec3', multi: false, kind: 'mc',
      prompt: 'Divide <span class="math">(x<sup>3</sup> + 2x<sup>2</sup> - 2x - 3) / (x<sup>2</sup> + x - 1)</span>.',
      options: [
        { id: 'A', html: '<span class="math">x + 1 + [-2x - 2]/(x<sup>2</sup> + x - 1)</span>' },
        { id: 'B', html: '<span class="math">x + 1 + [0]</span>' },
        { id: 'C', html: '<span class="math">x + 1 + [2x + 2]/(x<sup>2</sup> + x - 1)</span>' },
        { id: 'D', html: '<span class="math">x + 1 + [-2]/(x<sup>2</sup> + x - 1)</span>' }
      ],
      ans: ['A'],
      optionFeedback: {
        A: 'Correct! x(x²+x-1) = x³+x²-x leaving x²-x-3; +1(x²+x-1) = x²+x-1; subtracting gives (-x-x) + (-3+1) = -2x - 2.',
        B: '(x + 1)(x² + x - 1) = x³ + 2x² - 1, which does not match -2x - 3.',
        C: 'Sign error subtracting in long division: (-x) - (+x) = -2x and -3 - (-1) = -2.',
        D: 'Don’t drop the -2x remainder term!'
      },
      explain: 'Quotient x + 1 with remainder -2x - 2.'
    },
    {
      num: 13, section: 'sec1', multi: false, kind: 'mc',
      prompt: 'What are the real solutions to <span class="math">f(x) = 0.25(x + 2)(x - 1)(x - 3)</span> shown below?',
      svgPrompt: { kind: 'poly', coeffs: [0.25, -0.5, -1.25, 1.5], range: 5 },
      options: [
        { id: 'A', html: '<span class="math">x = -2, 1, and 3</span>' },
        { id: 'B', html: '<span class="math">x = -3, -1, and 2</span>' },
        { id: 'C', html: '<span class="math">x = 1.5</span>' },
        { id: 'D', html: '<span class="math">x = -0.8 and 2.1</span>' }
      ],
      ans: ['A'],
      optionFeedback: {
        A: 'Correct! The curve crosses the x-axis at x = -2, 1, and 3.',
        B: 'You flipped the signs of the x-intercepts.',
        C: '1.5 is the y-intercept, not the x-intercept solutions.',
        D: 'Those are turning point x-values, not x-intercepts.'
      },
      explain: 'Real solutions are the x-intercepts: -2, 1, and 3.'
    },
    {
      num: 14, section: 'sec1', multi: false, kind: 'mc',
      prompt: 'What is the maximum number of turning points possible for a polynomial of degree <span class="math">8</span>?',
      options: [
        { id: 'A', html: '7' },
        { id: 'B', html: '8' },
        { id: 'C', html: '9' },
        { id: 'D', html: '6' }
      ],
      ans: ['A'],
      optionFeedback: {
        A: 'Correct! Max turning points = degree - 1 = 8 - 1 = 7.',
        B: '8 is the degree / max number of zeros, not turning points.',
        C: 'Subtract 1 from degree, do not add 1.',
        D: '8 - 1 = 7, not 6.'
      },
      explain: 'Max turning points = 8 - 1 = 7.'
    }
  ],

  // Practice Test A: 14 questions matching Mod 4 Blueprint (zero verbatim overlap with Mod 4 PDF)
  testA: {
    id: 'testA',
    title: 'Practice Test A',
    subtitle: '14 questions covering all Module 4 Polynomial skills.',
    items: [
      {
        num: 1, section: 'sec1', multi: false, kind: 'mc',
        prompt: 'Describe the end behavior of <span class="math">f(x) = -5x<sup>2</sup> + 4x<sup>3</sup> - 7 + 2x</span>.',
        options: [
          { id: 'A', html: 'Left: Down (&darr;), Right: Up (&uarr;)' },
          { id: 'B', html: 'Left: Up (&uarr;), Right: Down (&darr;)' },
          { id: 'C', html: 'Left: Down (&darr;), Right: Down (&darr;)' },
          { id: 'D', html: 'Left: Up (&uarr;), Right: Up (&uarr;)' }
        ],
        ans: ['A'],
        optionFeedback: {
          A: 'Correct! Highest degree term is +4x³ (odd degree, positive lead) → falls left, rises right.',
          B: 'Up-left / Down-right is for a NEGATIVE odd leading term.',
          C: 'You looked at the first written term -5x² instead of the highest power +4x³!',
          D: 'Even positive (+x²) goes up on both ends; degree 3 goes in opposite directions.'
        },
        explain: 'Standard order starts with +4x³ (odd, positive) → Left Down, Right Up.'
      },
      {
        num: 2, section: 'sec1', multi: false, kind: 'mc',
        prompt: 'Describe the end behavior of <span class="math">g(x) = 4x<sup>4</sup> + 5x - 6x<sup>2</sup> - 3</span>.',
        options: [
          { id: 'A', html: 'Left: Up (&uarr;), Right: Up (&uarr;)' },
          { id: 'B', html: 'Left: Down (&darr;), Right: Down (&darr;)' },
          { id: 'C', html: 'Left: Down (&darr;), Right: Up (&uarr;)' },
          { id: 'D', html: 'Left: Up (&uarr;), Right: Down (&darr;)' }
        ],
        ans: ['A'],
        optionFeedback: {
          A: 'Correct! Leading term +4x⁴ has even degree 4 and positive lead → both ends rise.',
          B: 'Both ends down requires a negative leading coefficient.',
          C: 'Opposite ends occur only for odd degrees.',
          D: 'Opposite ends occur only for odd degrees.'
        },
        explain: 'Even degree 4 + positive lead +4 → Left Up, Right Up.'
      },
      {
        num: 3, section: 'sec1', multi: false, kind: 'mc',
        prompt: 'Which of the following shows a <strong>quadratic trinomial</strong>?',
        options: [
          { id: 'A', html: '<span class="math">j(x) = 6x<sup>2</sup> - 5x + 3</span>' },
          { id: 'B', html: '<span class="math">h(x) = 3x<sup>3</sup> - 5x</span>' },
          { id: 'C', html: '<span class="math">k(x) = -9x<sup>2</sup></span>' },
          { id: 'D', html: '<span class="math">l(x) = -2x<sup>3</sup> + 4x<sup>2</sup> - x + 7</span>' }
        ],
        ans: ['A'],
        optionFeedback: {
          A: 'Correct! Degree 2 (quadratic) and 3 terms (trinomial).',
          B: 'Degree 3 with 2 terms is a cubic binomial.',
          C: '1 term is a quadratic monomial.',
          D: 'Degree 3 with 4 terms is a cubic polynomial.'
        },
        explain: '6x² - 5x + 3 has degree 2 and 3 terms.'
      },
      {
        num: 4, section: 'sec1', multi: false, kind: 'mc',
        prompt: 'Which best describes <span class="math">m(x) = -7x<sup>3</sup> + 8</span>?',
        options: [
          { id: 'A', html: 'cubic binomial' },
          { id: 'B', html: 'quadratic trinomial' },
          { id: 'C', html: 'cubic monomial' },
          { id: 'D', html: 'linear binomial' }
        ],
        ans: ['A'],
        optionFeedback: {
          A: 'Correct! Degree 3 = cubic; 2 terms = binomial.',
          B: 'Degree 3 is cubic and 2 terms is binomial.',
          C: 'There are 2 terms (-7x³ and +8), not 1.',
          D: 'Exponent 3 is cubic, not linear.'
        },
        explain: 'Degree 3 and 2 terms = cubic binomial.'
      },
      {
        num: 5, section: 'sec2', multi: false, kind: 'mc',
        prompt: 'Simplify <span class="math">(4x<sup>3</sup> - 3x + 2x<sup>2</sup>) + (8x<sup>2</sup> - 2x + 5)</span>.',
        options: [
          { id: 'A', html: '<span class="math">4x<sup>3</sup> + 10x<sup>2</sup> - 5x + 5</span>' },
          { id: 'B', html: '<span class="math">12x<sup>5</sup> - 5x + 5</span>' },
          { id: 'C', html: '<span class="math">4x<sup>3</sup> + 5x<sup>2</sup> - 5x + 5</span>' },
          { id: 'D', html: '<span class="math">4x<sup>3</sup> + 10x<sup>2</sup> - x + 5</span>' }
        ],
        ans: ['A'],
        optionFeedback: {
          A: 'Correct! 4x³ + (2 + 8)x² + (-3 - 2)x + 5 = 4x³ + 10x² - 5x + 5.',
          B: 'Never add exponents or combine 4x³ with 8x².',
          C: 'Combine matching x² terms (2x² + 8x² = 10x²), not -3x + 8x².',
          D: '-3x + (-2x) = -5x, not -x.'
        },
        explain: '4x³ + 10x² - 5x + 5.'
      },
      {
        num: 6, section: 'sec2', multi: false, kind: 'mc',
        prompt: 'Simplify <span class="math">(5x<sup>3</sup> + 2x - 3) - (2x<sup>3</sup> + 4x<sup>2</sup> - 6x + 4)</span>.',
        options: [
          { id: 'A', html: '<span class="math">3x<sup>3</sup> - 4x<sup>2</sup> + 8x - 7</span>' },
          { id: 'B', html: '<span class="math">3x<sup>3</sup> + 4x<sup>2</sup> - 4x + 1</span>' },
          { id: 'C', html: '<span class="math">7x<sup>3</sup> + 4x<sup>2</sup> - 4x + 1</span>' },
          { id: 'D', html: '<span class="math">3x<sup>3</sup> - 4x<sup>2</sup> - 4x - 7</span>' }
        ],
        ans: ['A'],
        optionFeedback: {
          A: 'Correct! Distributing minus gives -2x³ - 4x² + 6x - 4 → 3x³ - 4x² + 8x - 7.',
          B: 'Distribute the minus sign to +4x², -6x, and +4 inside the second group.',
          C: 'You added instead of subtracting.',
          D: '2x - (-6x) = 2x + 6x = 8x, not -4x.'
        },
        explain: '3x³ - 4x² + 8x - 7.'
      },
      {
        num: 7, section: 'sec2', multi: false, kind: 'mc',
        prompt: 'Simplify <span class="math">(x + 2)(x<sup>2</sup> - 3x + 5)</span>.',
        options: [
          { id: 'A', html: '<span class="math">x<sup>3</sup> - x<sup>2</sup> - x + 10</span>' },
          { id: 'B', html: '<span class="math">x<sup>3</sup> - 3x + 10</span>' },
          { id: 'C', html: '<span class="math">x<sup>3</sup> + x<sup>2</sup> - x + 10</span>' },
          { id: 'D', html: '<span class="math">x<sup>3</sup> - x<sup>2</sup> + 11x + 10</span>' }
        ],
        ans: ['A'],
        optionFeedback: {
          A: 'Correct! x³ - 3x² + 5x + 2x² - 6x + 10 = x³ - x² - x + 10.',
          B: 'Multiply every term in (x + 2) by every term in the trinomial.',
          C: '-3x² + 2x² = -x², not +x².',
          D: '5x - 6x = -x, not +11x.'
        },
        explain: 'x³ - x² - x + 10.'
      },
      {
        num: 8, section: 'sec2', multi: false, kind: 'mc',
        prompt: 'Simplify <span class="math">(x<sup>2</sup> + 2x - 1)(x<sup>2</sup> - 2x - 3)</span>.',
        options: [
          { id: 'A', html: '<span class="math">x<sup>4</sup> - 8x<sup>2</sup> - 4x + 3</span>' },
          { id: 'B', html: '<span class="math">x<sup>4</sup> - 4x<sup>2</sup> + 3</span>' },
          { id: 'C', html: '<span class="math">x<sup>4</sup> + 4x<sup>3</sup> - 8x<sup>2</sup> - 4x + 3</span>' },
          { id: 'D', html: '<span class="math">x<sup>4</sup> - 8x<sup>2</sup> + 4x + 3</span>' }
        ],
        ans: ['A'],
        optionFeedback: {
          A: 'Correct! x⁴ - 2x³ - 3x² + 2x³ - 4x² - 6x - x² + 2x + 3 = x⁴ - 8x² - 4x + 3.',
          B: 'Use a 3×3 area box for all 9 terms, not just vertical pairs.',
          C: '-2x³ + 2x³ cancels out to 0.',
          D: '-6x + 2x = -4x, not +4x.'
        },
        explain: 'x⁴ - 8x² - 4x + 3.'
      },
      {
        num: 9, section: 'sec2', multi: false, kind: 'mc',
        prompt: 'Simplify <span class="math">10x<sup>3</sup>(3x - 4)</span>.',
        options: [
          { id: 'A', html: '<span class="math">30x<sup>4</sup> - 40x<sup>3</sup></span>' },
          { id: 'B', html: '<span class="math">30x<sup>3</sup> - 40x<sup>3</sup></span>' },
          { id: 'C', html: '<span class="math">30x<sup>4</sup> - 4</span>' },
          { id: 'D', html: '<span class="math">13x<sup>4</sup> - 40x<sup>3</sup></span>' }
        ],
        ans: ['A'],
        optionFeedback: {
          A: 'Correct! 10x³ · 3x = 30x⁴ and 10x³ · (-4) = -40x³.',
          B: 'Add exponents when multiplying x³ · x = x⁴.',
          C: 'Distribute 10x³ to -4 too (-40x³).',
          D: 'Multiply 10·3 = 30, do not add.'
        },
        explain: '30x⁴ - 40x³.'
      },
      {
        num: 10, section: 'sec3', multi: false, kind: 'mc',
        prompt: 'Divide <span class="math">(x<sup>3</sup> - 5x<sup>2</sup> + 2x + 8) / (x - 2)</span>.',
        options: [
          { id: 'A', html: '<span class="math">x<sup>2</sup> - 3x - 4</span>' },
          { id: 'B', html: '<span class="math">x<sup>2</sup> - 7x + 16 + [-24/(x - 2)]</span>' },
          { id: 'C', html: '<span class="math">x<sup>2</sup> - 3x + 4</span>' },
          { id: 'D', html: '<span class="math">x<sup>2</sup> + 3x - 4</span>' }
        ],
        ans: ['A'],
        optionFeedback: {
          A: 'Correct! [1, -5, 2, 8] with +2 gives [1, -3, -4 | 0] → x² - 3x - 4.',
          B: 'Use +2 (not -2) for (x - 2).',
          C: '2 + (-6) = -4, not +4.',
          D: '-5 + 2 = -3, not +3.'
        },
        explain: 'x² - 3x - 4.'
      },
      {
        num: 11, section: 'sec3', multi: false, kind: 'mc',
        prompt: 'Divide <span class="math">(4x<sup>3</sup> - 2x<sup>2</sup> + 7) / (x - 1)</span>.',
        options: [
          { id: 'A', html: '<span class="math">4x<sup>2</sup> + 2x + 2 + [9/(x - 1)]</span>' },
          { id: 'B', html: '<span class="math">4x<sup>2</sup> + 2x + [9/(x - 1)]</span>' },
          { id: 'C', html: '<span class="math">4x<sup>2</sup> + 2x + 2 + [-9/(x - 1)]</span>' },
          { id: 'D', html: '<span class="math">4x<sup>2</sup> - 6x + [13/(x - 1)]</span>' }
        ],
        ans: ['A'],
        optionFeedback: {
          A: 'Correct! With 0x placeholder [4, -2, 0, 7] and +1: [4, 2, 2 | 9].',
          B: 'Don’t forget the 0x placeholder!',
          C: 'Remainder is 7 + 2 = +9, not -9.',
          D: 'Use +1 (not -1) for (x - 1) and include 0x.'
        },
        explain: '4x² + 2x + 2 + 9/(x - 1).'
      },
      {
        num: 12, section: 'sec3', multi: false, kind: 'mc',
        prompt: 'Divide <span class="math">(x<sup>3</sup> + 3x<sup>2</sup> + x - 3) / (x<sup>2</sup> + 2x - 1)</span>.',
        options: [
          { id: 'A', html: '<span class="math">x + 1 + [-2/(x<sup>2</sup> + 2x - 1)]</span>' },
          { id: 'B', html: '<span class="math">x + 1</span>' },
          { id: 'C', html: '<span class="math">x + 1 + [2/(x<sup>2</sup> + 2x - 1)]</span>' },
          { id: 'D', html: '<span class="math">x + 1 + [-2x/(x<sup>2</sup> + 2x - 1)]</span>' }
        ],
        ans: ['A'],
        optionFeedback: {
          A: 'Correct! (x + 1)(x² + 2x - 1) = x³ + 3x² + x - 1; subtracting from x³ + 3x² + x - 3 leaves -3 - (-1) = -2.',
          B: 'Check the constant: -3 - (-1) = -2, so there is a remainder of -2.',
          C: 'Sign error subtracting -1: -3 - (-1) = -3 + 1 = -2, not +2.',
          D: 'The x-terms cancel completely (2x - 2x = 0).'
        },
        explain: 'Quotient x + 1 with remainder -2.'
      },
      {
        num: 13, section: 'sec1', multi: false, kind: 'mc',
        prompt: 'What are the solutions to the polynomial function <span class="math">f(x) = 0.25(x + 3)(x + 1)(x - 2)</span> graphed below?',
        svgPrompt: { kind: 'poly', coeffs: [0.25, 0.5, -1.25, -1.5], range: 5 },
        options: [
          { id: 'A', html: '<span class="math">x = -3, -1, and 2</span>' },
          { id: 'B', html: '<span class="math">x = -2, 1, and 3</span>' },
          { id: 'C', html: '<span class="math">x = -1.5</span>' },
          { id: 'D', html: '<span class="math">x = -2.1 and 0.8</span>' }
        ],
        ans: ['A'],
        optionFeedback: {
          A: 'Correct! The graph crosses the x-axis at -3, -1, and 2.',
          B: 'You flipped the signs of the x-intercepts.',
          C: '-1.5 is the y-intercept, not the x-intercept solutions.',
          D: 'Those are turning points, not x-intercepts.'
        },
        explain: 'x-intercepts are x = -3, -1, and 2.'
      },
      {
        num: 14, section: 'sec1', multi: false, kind: 'mc',
        prompt: 'What is the maximum number of turning points possible for a polynomial function with <strong>degree 7</strong>?',
        options: [
          { id: 'A', html: '6' },
          { id: 'B', html: '7' },
          { id: 'C', html: '8' },
          { id: 'D', html: '5' }
        ],
        ans: ['A'],
        optionFeedback: {
          A: 'Correct! Max turning points = degree - 1 = 7 - 1 = 6.',
          B: '7 is the degree / max zeros, not turning points.',
          C: 'Subtract 1 from 7, do not add 1.',
          D: '7 - 1 = 6, not 5.'
        },
        explain: '7 - 1 = 6 turning points.'
      }
    ]
  },

  // Practice Test B: 14 distinct questions matching Mod 4 Blueprint
  testB: {
    id: 'testB',
    title: 'Practice Test B',
    subtitle: '14 new questions · Second full Module 4 practice test.',
    items: [
      {
        num: 1, section: 'sec1', multi: false, kind: 'mc',
        prompt: 'Describe the end behavior of <span class="math">f(x) = 7x<sup>2</sup> - 6x<sup>3</sup> + 3 - x</span>.',
        options: [
          { id: 'A', html: 'Left: Up (&uarr;), Right: Down (&darr;)' },
          { id: 'B', html: 'Left: Down (&darr;), Right: Up (&uarr;)' },
          { id: 'C', html: 'Left: Up (&uarr;), Right: Up (&uarr;)' },
          { id: 'D', html: 'Left: Down (&darr;), Right: Down (&darr;)' }
        ],
        ans: ['A'],
        optionFeedback: {
          A: 'Correct! Leading term is -6x³ (odd degree, negative lead) → rises left, falls right.',
          B: 'Down-left / Up-right is for a positive odd leading term.',
          C: 'Look at -6x³, not 7x²!',
          D: 'Even negative falls on both ends; odd goes opposite directions.'
        },
        explain: 'Leading term -6x³ → Left Up, Right Down.'
      },
      {
        num: 2, section: 'sec1', multi: false, kind: 'mc',
        prompt: 'Describe the end behavior of <span class="math">g(x) = -2x<sup>4</sup> + 3x + 4x<sup>2</sup> + 5</span>.',
        options: [
          { id: 'A', html: 'Left: Down (&darr;), Right: Down (&darr;)' },
          { id: 'B', html: 'Left: Up (&uarr;), Right: Up (&uarr;)' },
          { id: 'C', html: 'Left: Up (&uarr;), Right: Down (&darr;)' },
          { id: 'D', html: 'Left: Down (&darr;), Right: Up (&uarr;)' }
        ],
        ans: ['A'],
        optionFeedback: {
          A: 'Correct! Leading term -2x⁴ has even degree 4 and negative lead → both ends go down.',
          B: 'Both up requires a positive leading coefficient.',
          C: 'Opposite ends occur only for odd degrees.',
          D: 'Opposite ends occur only for odd degrees.'
        },
        explain: 'Even degree 4 + negative lead -2 → both ends down.'
      },
      {
        num: 3, section: 'sec1', multi: false, kind: 'mc',
        prompt: 'Which polynomial below is a <strong>quartic binomial</strong>?',
        options: [
          { id: 'A', html: '<span class="math">p(x) = -3x<sup>4</sup> + 5x</span>' },
          { id: 'B', html: '<span class="math">q(x) = 4x<sup>3</sup> - 5x</span>' },
          { id: 'C', html: '<span class="math">r(x) = -3x<sup>4</sup> + 5x - 1</span>' },
          { id: 'D', html: '<span class="math">s(x) = -3x<sup>4</sup></span>' }
        ],
        ans: ['A'],
        optionFeedback: {
          A: 'Correct! Degree 4 (quartic) and 2 terms (binomial).',
          B: 'Degree 3 is cubic, not quartic.',
          C: '3 terms is a quartic trinomial.',
          D: '1 term is a quartic monomial.'
        },
        explain: '-3x⁴ + 5x has degree 4 and 2 terms.'
      },
      {
        num: 4, section: 'sec1', multi: false, kind: 'mc',
        prompt: 'Which best describes <span class="math">m(x) = 8x<sup>3</sup> - 5x + 2</span>?',
        options: [
          { id: 'A', html: 'cubic trinomial' },
          { id: 'B', html: 'quadratic trinomial' },
          { id: 'C', html: 'cubic binomial' },
          { id: 'D', html: 'quartic trinomial' }
        ],
        ans: ['A'],
        optionFeedback: {
          A: 'Correct! Degree 3 = cubic; 3 terms = trinomial.',
          B: 'Degree 3 is cubic (quadratic is degree 2).',
          C: 'There are 3 terms, so it is a trinomial.',
          D: 'Quartic is degree 4.'
        },
        explain: 'Degree 3 and 3 terms = cubic trinomial.'
      },
      {
        num: 5, section: 'sec2', multi: false, kind: 'mc',
        prompt: 'Simplify <span class="math">(6x<sup>3</sup> - 4x + 3x<sup>2</sup>) + (5x<sup>2</sup> - 5x + 9)</span>.',
        options: [
          { id: 'A', html: '<span class="math">6x<sup>3</sup> + 8x<sup>2</sup> - 9x + 9</span>' },
          { id: 'B', html: '<span class="math">11x<sup>5</sup> - 9x + 9</span>' },
          { id: 'C', html: '<span class="math">6x<sup>3</sup> + x<sup>2</sup> - 9x + 9</span>' },
          { id: 'D', html: '<span class="math">6x<sup>3</sup> + 8x<sup>2</sup> + x + 9</span>' }
        ],
        ans: ['A'],
        optionFeedback: {
          A: 'Correct! 6x³ + (3 + 5)x² + (-4 - 5)x + 9 = 6x³ + 8x² - 9x + 9.',
          B: 'Do not combine 6x³ and 5x² or add exponents.',
          C: 'Combine 3x² + 5x² = 8x², not -4x + 5x².',
          D: '-4x + (-5x) = -9x, not +x.'
        },
        explain: '6x³ + 8x² - 9x + 9.'
      },
      {
        num: 6, section: 'sec2', multi: false, kind: 'mc',
        prompt: 'Simplify <span class="math">(6x<sup>3</sup> + 3x - 2) - (4x<sup>3</sup> + 5x<sup>2</sup> - 2x + 7)</span>.',
        options: [
          { id: 'A', html: '<span class="math">2x<sup>3</sup> - 5x<sup>2</sup> + 5x - 9</span>' },
          { id: 'B', html: '<span class="math">2x<sup>3</sup> + 5x<sup>2</sup> + x + 5</span>' },
          { id: 'C', html: '<span class="math">10x<sup>3</sup> + 5x<sup>2</sup> + x + 5</span>' },
          { id: 'D', html: '<span class="math">2x<sup>3</sup> - 5x<sup>2</sup> + x - 9</span>' }
        ],
        ans: ['A'],
        optionFeedback: {
          A: 'Correct! -4x³ - 5x² + 2x - 7 combined with 6x³ + 3x - 2 gives 2x³ - 5x² + 5x - 9.',
          B: 'Distribute the negative sign to ALL terms in the second polynomial!',
          C: 'You added instead of subtracting.',
          D: '3x - (-2x) = 3x + 2x = 5x, not +x.'
        },
        explain: '2x³ - 5x² + 5x - 9.'
      },
      {
        num: 7, section: 'sec2', multi: false, kind: 'mc',
        prompt: 'Simplify <span class="math">(x - 2)(x<sup>2</sup> + 4x - 3)</span>.',
        options: [
          { id: 'A', html: '<span class="math">x<sup>3</sup> + 2x<sup>2</sup> - 11x + 6</span>' },
          { id: 'B', html: '<span class="math">x<sup>3</sup> + 4x + 6</span>' },
          { id: 'C', html: '<span class="math">x<sup>3</sup> + 6x<sup>2</sup> - 11x + 6</span>' },
          { id: 'D', html: '<span class="math">x<sup>3</sup> + 2x<sup>2</sup> + 5x - 6</span>' }
        ],
        ans: ['A'],
        optionFeedback: {
          A: 'Correct! x³ + 4x² - 3x - 2x² - 8x + 6 = x³ + 2x² - 11x + 6.',
          B: 'Multiply every term in (x - 2) by every term in the trinomial.',
          C: '4x² - 2x² = 2x², not 6x².',
          D: '-3x - 8x = -11x and (-2)(-3) = +6.'
        },
        explain: 'x³ + 2x² - 11x + 6.'
      },
      {
        num: 8, section: 'sec2', multi: false, kind: 'mc',
        prompt: 'Simplify <span class="math">(x<sup>2</sup> - x + 2)(x<sup>2</sup> + x - 3)</span>.',
        options: [
          { id: 'A', html: '<span class="math">x<sup>4</sup> - 2x<sup>2</sup> + 5x - 6</span>' },
          { id: 'B', html: '<span class="math">x<sup>4</sup> - x<sup>2</sup> - 6</span>' },
          { id: 'C', html: '<span class="math">x<sup>4</sup> + 2x<sup>3</sup> - 2x<sup>2</sup> + 5x - 6</span>' },
          { id: 'D', html: '<span class="math">x<sup>4</sup> - 2x<sup>2</sup> - x - 6</span>' }
        ],
        ans: ['A'],
        optionFeedback: {
          A: 'Correct! x⁴ + x³ - 3x² - x³ - x² + 3x + 2x² + 2x - 6 = x⁴ - 2x² + 5x - 6.',
          B: 'Multiply all 9 pairs, not just vertical terms.',
          C: 'x³ - x³ cancels out to 0.',
          D: '3x + 2x = 5x, not -x.'
        },
        explain: 'x⁴ - 2x² + 5x - 6.'
      },
      {
        num: 9, section: 'sec2', multi: false, kind: 'mc',
        prompt: 'Simplify <span class="math">11x<sup>3</sup>(2x - 5)</span>.',
        options: [
          { id: 'A', html: '<span class="math">22x<sup>4</sup> - 55x<sup>3</sup></span>' },
          { id: 'B', html: '<span class="math">22x<sup>3</sup> - 55x<sup>3</sup></span>' },
          { id: 'C', html: '<span class="math">22x<sup>4</sup> - 5</span>' },
          { id: 'D', html: '<span class="math">13x<sup>4</sup> - 55x<sup>3</sup></span>' }
        ],
        ans: ['A'],
        optionFeedback: {
          A: 'Correct! 11x³ · 2x = 22x⁴ and 11x³ · (-5) = -55x³.',
          B: 'Add exponents: x³ · x = x⁴.',
          C: 'Multiply 11x³ by -5 as well (-55x³).',
          D: 'Multiply 11·2 = 22, do not add.'
        },
        explain: '22x⁴ - 55x³.'
      },
      {
        num: 10, section: 'sec3', multi: false, kind: 'mc',
        prompt: 'Divide <span class="math">(x<sup>3</sup> - 6x<sup>2</sup> + 5x + 12) / (x - 3)</span>.',
        options: [
          { id: 'A', html: '<span class="math">x<sup>2</sup> - 3x - 4</span>' },
          { id: 'B', html: '<span class="math">x<sup>2</sup> - 9x + 32 + [-84/(x - 3)]</span>' },
          { id: 'C', html: '<span class="math">x<sup>2</sup> - 3x + 4</span>' },
          { id: 'D', html: '<span class="math">x<sup>2</sup> + 3x - 4</span>' }
        ],
        ans: ['A'],
        optionFeedback: {
          A: 'Correct! [1, -6, 5, 12] with +3 gives [1, -3, -4 | 0] → x² - 3x - 4.',
          B: 'Use +3 (not -3) for divisor (x - 3).',
          C: '5 + (-9) = -4, not +4.',
          D: '-6 + 3 = -3, not +3.'
        },
        explain: 'x² - 3x - 4.'
      },
      {
        num: 11, section: 'sec3', multi: false, kind: 'mc',
        prompt: 'Divide <span class="math">(5x<sup>3</sup> - 2x<sup>2</sup> + 4) / (x - 1)</span>.',
        options: [
          { id: 'A', html: '<span class="math">5x<sup>2</sup> + 3x + 3 + [7/(x - 1)]</span>' },
          { id: 'B', html: '<span class="math">5x<sup>2</sup> + 3x + [7/(x - 1)]</span>' },
          { id: 'C', html: '<span class="math">5x<sup>2</sup> + 3x + 3 + [-7/(x - 1)]</span>' },
          { id: 'D', html: '<span class="math">5x<sup>2</sup> - 7x + [11/(x - 1)]</span>' }
        ],
        ans: ['A'],
        optionFeedback: {
          A: 'Correct! With 0x placeholder [5, -2, 0, 4] and +1: [5, 3, 3 | 7].',
          B: 'Include the 0x placeholder!',
          C: 'Remainder is 4 + 3 = +7, not -7.',
          D: 'Use +1 (not -1) for (x - 1) and include 0x.'
        },
        explain: '5x² + 3x + 3 + 7/(x - 1).'
      },
      {
        num: 12, section: 'sec3', multi: false, kind: 'mc',
        prompt: 'Divide <span class="math">(x<sup>3</sup> + 4x<sup>2</sup> + 2x - 5) / (x<sup>2</sup> + 2x - 1)</span>.',
        options: [
          { id: 'A', html: '<span class="math">x + 2 + [-x - 3]/(x<sup>2</sup> + 2x - 1)</span>' },
          { id: 'B', html: '<span class="math">x + 2</span>' },
          { id: 'C', html: '<span class="math">x + 2 + [x + 3]/(x<sup>2</sup> + 2x - 1)</span>' },
          { id: 'D', html: '<span class="math">x + 2 + [-x + 3]/(x<sup>2</sup> + 2x - 1)</span>' }
        ],
        ans: ['A'],
        optionFeedback: {
          A: 'Correct! x(x²+2x-1) = x³+2x²-x leaving 2x²+3x-5; +2(x²+2x-1) = 2x²+4x-2; subtracting gives (3x-4x) + (-5+2) = -x - 3.',
          B: 'Check the remaining terms after subtracting 2x² + 4x - 2: -x - 3 ≠ 0.',
          C: 'Sign error subtracting 4x and -2: 3x - 4x = -x and -5 - (-2) = -3.',
          D: '-5 - (-2) = -5 + 2 = -3, not +3.'
        },
        explain: 'Quotient x + 2 with remainder -x - 3.'
      },
      {
        num: 13, section: 'sec1', multi: false, kind: 'mc',
        prompt: 'What are the solutions to <span class="math">f(x) = 0.25(x + 1)(x - 2)(x - 4)</span> shown below?',
        svgPrompt: { kind: 'poly', coeffs: [0.25, -1.25, 0.5, 2], range: 5 },
        options: [
          { id: 'A', html: '<span class="math">x = -1, 2, and 4</span>' },
          { id: 'B', html: '<span class="math">x = -4, -2, and 1</span>' },
          { id: 'C', html: '<span class="math">x = 2</span>' },
          { id: 'D', html: '<span class="math">x = 0.2 and 3.1</span>' }
        ],
        ans: ['A'],
        optionFeedback: {
          A: 'Correct! The curve crosses the x-axis at -1, 2, and 4.',
          B: 'You flipped the signs of the x-intercepts.',
          C: '(0, 2) is the y-intercept; there are three x-intercepts.',
          D: 'Those are turning points, not x-intercepts.'
        },
        explain: 'x-intercepts are x = -1, 2, and 4.'
      },
      {
        num: 14, section: 'sec1', multi: false, kind: 'mc',
        prompt: 'What is the maximum number of turning points possible for a polynomial function with <strong>degree 4</strong>?',
        options: [
          { id: 'A', html: '3' },
          { id: 'B', html: '4' },
          { id: 'C', html: '5' },
          { id: 'D', html: '2' }
        ],
        ans: ['A'],
        optionFeedback: {
          A: 'Correct! Max turning points = degree - 1 = 4 - 1 = 3.',
          B: '4 is the degree / max zeros, not turning points.',
          C: 'Subtract 1 from 4, do not add 1.',
          D: '4 - 1 = 3, not 2.'
        },
        explain: '4 - 1 = 3 turning points.'
      }
    ]
  }
};
