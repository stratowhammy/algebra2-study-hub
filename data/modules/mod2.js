// Module 2: Linear Equations, Inequalities, and Systems
// 100% original questions modeled on Mod 2 skills (ZERO verbatim overlap with Algebra 2 - Mod 2.pdf)
// Every MC / multi-select item includes error-derived distractors and prepared optionFeedback pointers.

const frac = (n, d) => `<span class="frac"><span>${n}</span><span>${d}</span></span>`;

export const MOD2 = {
  id: 'mod2',
  number: 2,
  title: 'Module 2: Linear Equations, Inequalities & Systems',
  shortTitle: 'Linear Eq & Systems',
  subtitle: 'Multi-step equations & inequalities, literal formulas, absolute value, linear forms, modeling, 2×2 & 3×3 systems, and systems of inequalities.',
  topTraps: [
    { title: 'Dividing Inequality by Negative', desc: 'Flip <, >, ≤, ≥ whenever you multiply or divide both sides by a negative number.' },
    { title: 'Isolate |Expression| First', desc: 'Get |ax + b| completely alone BEFORE splitting into + and - cases—and check for extraneous roots!' },
    { title: 'Integer Standard Form Ax + By = C', desc: 'Clear all fractions and make sure A, B, C are integers (usually A > 0).' },
    { title: 'Point-Slope Sign Flip', desc: 'In y - y₁ = m(x - x₁), subtracting a negative point (-2, -5) becomes (x + 2) and (y + 5).' },
    { title: '3×3 & Systems Shading', desc: 'Test a point inside the overlap region in BOTH inequalities before choosing a graph.' }
  ],
  checklistItems: [
    'Distribute negatives accurately and flip inequality signs when dividing by negatives',
    'Isolate |expression| before writing Case 1 (+) and Case 2 (-) equations or inequalities',
    'Convert smoothly between Standard Form, Slope-Intercept Form, and Point-Slope Form',
    'Solve 2×2 and 3×3 systems by substitution/elimination and check break-even problems',
    'Graph systems of linear inequalities and identify overlapping shaded regions'
  ],
  sections: [
    {
      id: 'sec1',
      title: '01 · Equations, Inequalities, Formulas & Absolute Value',
      subtitle: 'Solve multi-step equations, literal formulas, and absolute value equations/inequalities.',
      concepts: [
        { id: 'c1_eq', label: '1. Equations & Inequalities', manipId: 'm2_eq', qIds: ['m2p1_1', 'm2p1_2', 'm2p1_3'] },
        { id: 'c1_lit', label: '2. Literal Formulas', manipId: 'm2_literal', qIds: ['m2p1_4', 'm2p1_5'] },
        { id: 'c1_abs', label: '3. Absolute Value & Tolerance', manipId: 'm2_abs', qIds: ['m2p1_6', 'm2p1_7', 'm2p1_8'] }
      ],
      practice: [
        {
          id: 'm2p1_1', tag: 'Multi-Step Linear Equation',
          prompt: 'Solve <span class="math">3(4x - 2) - 2(3x + 5) = 20</span>.',
          type: 'multi_input',
          fields: [{ key: 'x', label: 'x =', placeholder: '6', ans: 6 }],
          hint: 'Distribute: 12x - 6 - 6x - 10 = 20 → 6x - 16 = 20 → 6x = 36.',
          explain: '12x - 6 - 6x - 10 = 20 → 6x = 36 → x = 6.'
        },
        {
          id: 'm2p1_2', tag: 'Flipping Inequality Sign',
          prompt: 'Solve <span class="math">-4(x - 3) &ge; 20</span>.',
          type: 'multi_input',
          fields: [
            { key: 'sign', label: 'Inequality direction', kind: 'select', options: ['', 'x ≤', 'x ≥'], ans: 'x ≤' },
            { key: 'val', label: 'Boundary value', placeholder: '-2', ans: -2 }
          ],
          hint: 'Divide both sides by -4 and FLIP ≥ to ≤: x - 3 ≤ -5 → x ≤ -2.',
          explain: 'Dividing by -4 flips ≥ to ≤, giving x - 3 ≤ -5 → x ≤ -2.'
        },
        {
          id: 'm2p1_3', tag: 'Ordering Inequality Steps',
          prompt: 'To solve <span class="math">3(x + 2) - 7x &gt; 22</span>, enter the simplified coefficient of x and final boundary.',
          type: 'multi_input',
          fields: [
            { key: 'coeff', label: 'Combined x coeff (3x - 7x)', placeholder: '-4', ans: -4 },
            { key: 'bound', label: 'Final x < ___', placeholder: '-4', ans: -4 }
          ],
          hint: '3x + 6 - 7x > 22 → -4x + 6 > 22 → -4x > 16 → x < -4.',
          explain: '3x - 7x = -4x; -4x > 16 divides by -4 and flips to x < -4.'
        },
        {
          id: 'm2p1_4', tag: 'Literal Geometry Formula',
          prompt: 'The surface area of a cylinder without top is <span class="math">S = r<sup>2</sup> + 2rh</span>. Solve for <span class="math">h</span> when <span class="math">r = 4</span>.',
          type: 'multi_input',
          fields: [
            { key: 'r2', label: 'r² =', placeholder: '16', ans: 16 },
            { key: 'denom', label: 'Denominator (2r) =', placeholder: '8', ans: 8 },
            { key: 'expr', label: 'Formula for h', kind: 'select', options: ['', '(S - 16)/8', '(S + 16)/8', 'S - 16/8'], ans: '(S - 16)/8' }
          ],
          hint: 'Plug in r = 4: S = 16 + 8h → subtract 16: S - 16 = 8h → divide by 8.',
          explain: 'h = (S - 16) / 8.'
        },
        {
          id: 'm2p1_5', tag: 'Absolute Value Two Cases',
          prompt: 'Isolate <span class="math">|x - 4|</span> in <span class="math">3|x - 4| + 6 = 2x + 12</span> (divide by 3 after isolating).',
          type: 'multi_input',
          fields: [
            { key: 'c1', label: 'Case 1: x - 4 =', kind: 'select', options: ['', '(2/3)x + 2', '(2/3)x + 6', '-(2/3)x - 2'], ans: '(2/3)x + 2' },
            { key: 'c2', label: 'Case 2: x - 4 =', kind: 'select', options: ['', '-(2/3)x - 2', '-(2/3)x + 2', '(2/3)x - 2'], ans: '-(2/3)x - 2' }
          ],
          hint: 'Subtract 6 → 3|x - 4| = 2x + 6 → divide by 3 → |x - 4| = (2/3)x + 2.',
          explain: '|x - 4| = (2/3)x + 2 splits into +(2/3)x + 2 and -(2/3)x - 2.'
        },
        {
          id: 'm2p1_6', tag: 'Tolerance Word Problem',
          prompt: 'A machined bolt should be <span class="math">42 mm</span> long, varying by up to <span class="math">1.5 mm</span>. Enter the min and max acceptable lengths.',
          type: 'multi_input',
          fields: [
            { key: 'min', label: 'Min (mm)', placeholder: '40.5', ans: 40.5 },
            { key: 'max', label: 'Max (mm)', placeholder: '43.5', ans: 43.5 }
          ],
          hint: '42 - 1.5 ≤ x ≤ 42 + 1.5.',
          explain: 'Acceptable range is 40.5 ≤ x ≤ 43.5.'
        },
        {
          id: 'm2p1_7', tag: 'Absolute Value Inequality',
          prompt: 'Solve <span class="math">|3x + 6| - 2 &gt; 7</span>.',
          type: 'multi_input',
          fields: [
            { key: 'type', label: 'Compound type', kind: 'select', options: ['', 'OR (outside)', 'AND (between)'], ans: 'OR (outside)' },
            { key: 'left', label: 'x < ___', placeholder: '-5', ans: -5 },
            { key: 'right', label: 'x > ___', placeholder: '1', ans: 1 }
          ],
          hint: 'Isolate |3x + 6| > 9 → 3x + 6 < -9 (x < -5) OR 3x + 6 > 9 (x > 1).',
          explain: 'GreatOR (>) gives x < -5 or x > 1.'
        },
        {
          id: 'm2p1_8', tag: 'Check Extraneous Absolute Value',
          prompt: 'For <span class="math">|x - 2| = 3x - 10</span>, test the two candidate roots <span class="math">x = 4</span> and <span class="math">x = 3</span>. Which is valid?',
          type: 'multi_input',
          fields: [
            { key: 'valid', label: 'Valid solution(s)', kind: 'select', options: ['', 'x = 4 only', 'x = 3 only', 'Both 4 and 3', 'No solution'], ans: 'x = 4 only' }
          ],
          hint: 'Check x = 3: |3 - 2| = 1, while 3(3) - 10 = -1 (1 ≠ -1!). Check x = 4: |4 - 2| = 2 and 3(4) - 10 = 2.',
          explain: 'x = 3 is extraneous because |3 - 2| = 1 ≠ -1; only x = 4 works.'
        }
      ],
      quiz: [
        {
          id: 'm2q1_1', multi: false, kind: 'mc',
          prompt: 'Solve <span class="math">3(5x - 1) - 4(2x + 3) = 27</span>.',
          options: [
            { id: 'A', html: '<span class="math">x = 6</span>' },
            { id: 'B', html: '<span class="math">x = ' + frac('18', '7') + '</span>' },
            { id: 'C', html: '<span class="math">x = ' + frac('36', '7') + '</span>' },
            { id: 'D', html: '<span class="math">x = 3</span>' }
          ],
          ans: ['A'],
          optionFeedback: {
            A: 'Correct! 15x - 3 - 8x - 12 = 27 → 7x - 15 = 27 → 7x = 42 → x = 6.',
            B: 'Sign error distributing -4: -4(+3) = -12, not +12! Using +12 gives 7x + 9 = 27 → 18/7.',
            C: 'You forgot to distribute -4 to +3 (or -3), getting -6 instead of -15.',
            D: 'You subtracted 15 from 27 instead of adding 15 to 27.'
          },
          explain: '15x - 3 - 8x - 12 = 27 → 7x - 15 = 27 → 7x = 42 → x = 6.'
        },
        {
          id: 'm2q1_2', multi: false, kind: 'mc',
          prompt: 'Solve <span class="math">-3(x + 4) &ge; -18</span>.',
          options: [
            { id: 'A', html: '<span class="math">x &ge; 2</span>' },
            { id: 'B', html: '<span class="math">x &le; 2</span>' },
            { id: 'C', html: '<span class="math">x &le; -10</span>' },
            { id: 'D', html: '<span class="math">x &ge; -10</span>' }
          ],
          ans: ['B'],
          optionFeedback: {
            A: 'You forgot to flip the inequality sign ≥ to ≤ when dividing both sides by -3!',
            B: 'Correct! Dividing by -3 flips ≥ to ≤: x + 4 ≤ 6 → x ≤ 2.',
            C: 'You forgot to distribute -3 to +4 (-12), or subtracted 4 from -6 instead of +6.',
            D: 'Two errors: forgot to flip ≥ when dividing by -3 AND got the wrong right-side sign.'
          },
          explain: 'Divide by -3 and flip sign: x + 4 ≤ 6 → x ≤ 2.'
        },
        {
          id: 'm2q1_3', multi: false, kind: 'mc',
          prompt: 'The surface area of a box with square base is <span class="math">A = 2s<sup>2</sup> + 4sh</span>. Solve for <span class="math">h</span> when <span class="math">s = 3</span>.',
          options: [
            { id: 'A', html: '<span class="math">h = ' + frac('A - 18', '12') + '</span>' },
            { id: 'B', html: '<span class="math">h = ' + frac('A + 18', '12') + '</span>' },
            { id: 'C', html: '<span class="math">h = ' + frac('A - 9', '12') + '</span>' },
            { id: 'D', html: '<span class="math">h = ' + frac('A - 18', '4') + '</span>' }
          ],
          ans: ['A'],
          optionFeedback: {
            A: 'Correct! Substitute s = 3: A = 2(9) + 4(3)h = 18 + 12h → h = (A - 18)/12.',
            B: 'To move +18 to the other side, subtract 18 (A - 18), do not add 18.',
            C: 'You forgot the factor of 2 in 2s² = 2(3²) = 18.',
            D: 'Remember to plug s = 3 into 4sh as well: 4(3)h = 12h, not 4h.'
          },
          explain: 'A = 18 + 12h → A - 18 = 12h → h = (A - 18)/12.'
        },
        {
          id: 'm2q1_4', multi: false, kind: 'mc',
          prompt: 'Which step order correctly solves <span class="math">4(x - 2) - 7x &gt; 10</span>?',
          options: [
            { id: 'A', html: '<span class="math">4x - 8 - 7x &gt; 10 &rarr; -3x - 8 &gt; 10 &rarr; -3x &gt; 18 &rarr; x &lt; -6</span>' },
            { id: 'B', html: '<span class="math">4x - 8 - 7x &gt; 10 &rarr; -3x - 8 &gt; 10 &rarr; -3x &gt; 18 &rarr; x &gt; -6</span>' },
            { id: 'C', html: '<span class="math">4x - 2 - 7x &gt; 10 &rarr; -3x - 2 &gt; 10 &rarr; -3x &gt; 12 &rarr; x &lt; -4</span>' },
            { id: 'D', html: '<span class="math">4x - 8 - 7x &gt; 10 &rarr; -3x - 8 &gt; 10 &rarr; -3x &gt; 2 &rarr; x &lt; -2/3</span>' }
          ],
          ans: ['A'],
          optionFeedback: {
            A: 'Correct! Distribute 4, combine like terms (-3x), add 8 (18), and divide by -3 flipping > to <.',
            B: 'In the final step, dividing by -3 MUST flip > to <.',
            C: 'You forgot to multiply 4 by -2 when distributing 4(x - 2).',
            D: 'To undo -8, ADD 8 to 10 (giving 18), do not subtract 8 (giving 2).'
          },
          explain: '4x - 8 - 7x > 10 → -3x > 18 → x < -6.'
        },
        {
          id: 'm2q1_5', multi: true, kind: 'mc',
          prompt: 'Choose <strong>EXACTLY 2</strong> equations below that can be used to solve <span class="math">3|x - 2| + 3 = 6x - 9</span>.',
          options: [
            { id: 'A', html: '<span class="math">x - 2 = 2x - 4</span>' },
            { id: 'B', html: '<span class="math">x - 2 = -2x + 4</span>' },
            { id: 'C', html: '<span class="math">x - 2 = -2x - 4</span>' },
            { id: 'D', html: '<span class="math">x + 2 = 2x - 4</span>' },
            { id: 'E', html: '<span class="math">x - 2 = 2x + 4</span>' }
          ],
          ans: ['A', 'B'],
          optionFeedback: {
            A: 'Correct! Isolating |x - 2| gives 3|x - 2| = 6x - 12 → |x - 2| = 2x - 4, so Case 1 is x - 2 = 2x - 4.',
            B: 'Correct! Case 2 negates the ENTIRE right side: x - 2 = -(2x - 4) = -2x + 4.',
            C: 'When negating (2x - 4), distribute the negative to BOTH terms: -(-4) = +4, not -4.',
            D: 'Do not change the sign inside the absolute value bars (x - 2 stays x - 2).',
            E: 'Check isolating first: -9 - 3 = -12, and -12 / 3 = -4, not +4.'
          },
          explain: '3|x - 2| = 6x - 12 → |x - 2| = 2x - 4, giving x - 2 = 2x - 4 and x - 2 = -2x + 4.'
        },
        {
          id: 'm2q1_6', multi: false, kind: 'mc',
          prompt: 'Solve <span class="math">2|x - 5| + 4 = 3x - 2</span>. Round to the nearest hundredth if needed.',
          options: [
            { id: 'A', html: '<span class="math">x = ' + frac('16', '5') + ' (3.2)</span> and <span class="math">x = -4</span>' },
            { id: 'B', html: '<span class="math">x = 3.2</span> only' },
            { id: 'C', html: '<span class="math">x = -4</span> only' },
            { id: 'D', html: '<span class="math">x = 3.2</span> and <span class="math">x = 4</span>' }
          ],
          ans: ['B'],
          optionFeedback: {
            A: 'Check for extraneous roots! Plugging x = -4 into 3x - 2 gives -14, while 2|-4 - 5| + 4 = 22 (22 ≠ -14)!',
            B: 'Correct! Case 1: 2x - 6 = 3x - 2 → x = -4 (extraneous!). Case 2: -2x + 14 = 3x - 2 → 5x = 16 → x = 3.2 (checks: 2|3.2-5|+4 = 7.6 and 3(3.2)-2 = 7.6).',
            C: 'x = -4 is the EXTRANEOUS solution; x = 3.2 is the valid one.',
            D: 'Check the sign on Case 1: 2x - 10 + 4 = 3x - 2 → -6 + 2 = x → x = -4, not +4.'
          },
          explain: 'Only x = 3.2 checks in the original equation (x = -4 gives 22 = -14, extraneous).'
        },
        {
          id: 'm2q1_7', multi: false, kind: 'mc',
          prompt: '<strong>PACKAGING:</strong> A cereal box is labeled 450 grams, and actual weight <span class="math">x</span> may vary by at most 12 grams. Write the acceptable range in set-builder notation.',
          options: [
            { id: 'A', html: '<span class="math">{x | 438 &le; x &le; 462}</span>' },
            { id: 'B', html: '<span class="math">{x | 438 &lt; x &lt; 462}</span>' },
            { id: 'C', html: '<span class="math">{x | x &le; 438 or x &ge; 462}</span>' },
            { id: 'D', html: '<span class="math">{x | 444 &le; x &le; 456}</span>' }
          ],
          ans: ['A'],
          optionFeedback: {
            A: 'Correct! 450 - 12 = 438 and 450 + 12 = 462, inclusive ("at most" means ≤).',
            B: '"At most 12 grams" includes 12 grams, so use ≤ instead of <.',
            C: 'Weight stays WITHIN 12 grams of 450 (between 438 and 462), not outside.',
            D: 'Do not divide the tolerance 12 by 2—it varies by up to 12 in BOTH directions.'
          },
          explain: '|x - 450| ≤ 12 gives 438 ≤ x ≤ 462.'
        },
        {
          id: 'm2q1_8', multi: false, kind: 'mc',
          prompt: 'Solve <span class="math">|2x + 4| - 3 &gt; 5</span> and identify its number-line graph.',
          options: [
            { id: 'A', html: '<span class="math">x &lt; -6 or x &gt; 2</span> (open circles at -6 and 2, arrows outward)' },
            { id: 'B', html: '<span class="math">-6 &lt; x &lt; 2</span> (open circles, shaded between)' },
            { id: 'C', html: '<span class="math">x &le; -6 or x &ge; 2</span> (closed circles, arrows outward)' },
            { id: 'D', html: '<span class="math">x &lt; -2 or x &gt; 6</span> (open circles, arrows outward)' }
          ],
          ans: ['A'],
          optionFeedback: {
            A: 'Correct! |2x + 4| > 8 → 2x + 4 < -8 (x < -6) or 2x + 4 > 8 (x > 2), open circles because of strict >.',
            B: 'Greater-than (> "greatOR") splits into two outward rays (OR), not an inward segment (AND).',
            C: 'Strict > requires OPEN circles, not closed circles.',
            D: 'Sign error solving 2x + 4 < -8 and 2x + 4 > 8 (subtract 4, don’t add 4).'
          },
          explain: '|2x + 4| > 8 gives x < -6 or x > 2 with open endpoints.'
        },
        {
          id: 'm2q1_9', multi: false, kind: 'mc',
          prompt: 'Solve <span class="math">|3x - 3| + 2 &le; 11</span>.',
          options: [
            { id: 'A', html: '<span class="math">-2 &le; x &le; 4</span>' },
            { id: 'B', html: '<span class="math">x &le; -2 or x &ge; 4</span>' },
            { id: 'C', html: '<span class="math">-2 &lt; x &lt; 4</span>' },
            { id: 'D', html: '<span class="math">-4 &le; x &le; 2</span>' }
          ],
          ans: ['A'],
          optionFeedback: {
            A: 'Correct! |3x - 3| ≤ 9 → -9 ≤ 3x - 3 ≤ 9 → -6 ≤ 3x ≤ 12 → -2 ≤ x ≤ 4.',
            B: 'Less-than-or-equal (≤ "less thAND") gives values BETWEEN -2 and 4, not outside.',
            C: '≤ includes the endpoints, so keep ≤.',
            D: 'Sign error adding +3 across the compound inequality.'
          },
          explain: '|3x - 3| ≤ 9 solves to -2 ≤ x ≤ 4.'
        },
        {
          id: 'm2q1_10', multi: false, kind: 'mc',
          prompt: 'Solve the formula <span class="math">P = 2L + 2W</span> for <span class="math">W</span> when <span class="math">L = 7</span>.',
          options: [
            { id: 'A', html: '<span class="math">W = ' + frac('P - 14', '2') + '</span>' },
            { id: 'B', html: '<span class="math">W = ' + frac('P - 7', '2') + '</span>' },
            { id: 'C', html: '<span class="math">W = P - 14</span>' },
            { id: 'D', html: '<span class="math">W = ' + frac('P + 14', '2') + '</span>' }
          ],
          ans: ['A'],
          optionFeedback: {
            A: 'Correct! P = 14 + 2W → P - 14 = 2W → W = (P - 14)/2.',
            B: 'You forgot to multiply L = 7 by 2 (2L = 14, not 7).',
            C: 'You still need to divide by 2 to isolate W.',
            D: 'Subtract 14 from both sides, do not add.'
          },
          explain: 'P = 14 + 2W → W = (P - 14)/2.'
        }
      ]
    },
    {
      id: 'sec2',
      title: '02 · Linear Forms, Slope & Modeling',
      subtitle: 'Standard form, slope-intercept, point-slope, and modeling linear data.',
      concepts: [
        { id: 'c2_forms', label: '1. Standard & Slope-Int', manipId: 'm2_forms', qIds: ['m2p2_1', 'm2p2_2'] },
        { id: 'c2_pts', label: '2. Point-Slope & Models', manipId: 'm2_linebuilder', qIds: ['m2p2_3', 'm2p2_4', 'm2p2_5'] }
      ],
      practice: [
        {
          id: 'm2p2_1', tag: 'Standard Form (Integer Coeffs)',
          prompt: 'Rewrite <span class="math">y - ' + frac('3', '4') + 'x = 5</span> in integer Standard Form <span class="math">Ax + By = C</span> with <span class="math">A &gt; 0</span>.',
          type: 'multi_input',
          fields: [
            { key: 'A', label: 'A', placeholder: '3', ans: 3 },
            { key: 'B', label: 'B', placeholder: '-4', ans: -4 },
            { key: 'C', label: 'C', placeholder: '-20', ans: -20 }
          ],
          hint: 'Multiply everything by 4: 4y - 3x = 20 → -3x + 4y = 20 → multiply by -1 so A > 0: 3x - 4y = -20.',
          explain: '3x - 4y = -20 has integer coefficients and A = 3 > 0.'
        },
        {
          id: 'm2p2_2', tag: 'Standard → Slope-Intercept',
          prompt: 'Rewrite <span class="math">4x - 5y = 15</span> in slope-intercept form <span class="math">y = mx + b</span>.',
          type: 'multi_input',
          fields: [
            { key: 'm', label: 'Slope m', placeholder: '4/5', ans: 0.8, tol: 0.001 },
            { key: 'b', label: 'y-int b', placeholder: '-3', ans: -3 }
          ],
          hint: '-5y = -4x + 15 → divide by -5 → y = (4/5)x - 3.',
          explain: 'm = 4/5 and b = -3.'
        },
        {
          id: 'm2p2_3', tag: 'Point-Slope from Two Points',
          prompt: 'Find the slope of the line through <span class="math">(-2, 3)</span> and <span class="math">(4, -1)</span>.',
          type: 'multi_input',
          fields: [
            { key: 'm', label: 'Slope m', placeholder: '-2/3', ans: -2/3, tol: 0.01 }
          ],
          hint: 'm = (-1 - 3) / (4 - (-2)) = -4 / 6 = -2/3.',
          explain: 'Slope is -2/3.'
        },
        {
          id: 'm2p2_4', tag: 'Contextual Linear Model',
          prompt: 'A drone is at 140 ft after 2 sec and 60 ft after 6 sec (constant rate). Find its rate of descent and starting height at <span class="math">t = 0</span>.',
          type: 'multi_input',
          fields: [
            { key: 'm', label: 'Slope (ft/sec)', placeholder: '-20', ans: -20 },
            { key: 'b', label: 'Height at t = 0', placeholder: '180', ans: 180 }
          ],
          hint: 'm = (60 - 140)/(6 - 2) = -80/4 = -20. Then 140 = -20(2) + b → b = 180.',
          explain: 'h(t) = -20t + 180.'
        },
        {
          id: 'm2p2_5', tag: 'Match Equivalent Line Equations',
          prompt: 'Which equations pass through BOTH <span class="math">(1, 5)</span> and <span class="math">(3, -1)</span>? Pick YES or NO.',
          type: 'choice_grid',
          choices: [
            { letter: 'A', eq: 'y = -3x + 8', ans: 'YES' },
            { letter: 'B', eq: 'y - 5 = -3(x - 1)', ans: 'YES' },
            { letter: 'C', eq: '3x + y = 8', ans: 'YES' },
            { letter: 'D', eq: 'y + 1 = 3(x - 3)', ans: 'NO' }
          ],
          hint: 'Slope is (-1 - 5)/(3 - 1) = -3. Plug (1, 5) and (3, -1) into each.',
          explain: 'A, B, and C represent y = -3x + 8; D has slope +3.'
        }
      ],
      quiz: [
        {
          id: 'm2q2_1', multi: false, kind: 'mc',
          prompt: 'Which represents <span class="math">y - ' + frac('3', '5') + 'x = 4</span> in Standard Form <span class="math">Ax + By = C</span>?',
          options: [
            { id: 'A', html: '<span class="math">3x - 5y = -20</span>' },
            { id: 'B', html: '<span class="math">-3x + 5y = -20</span>' },
            { id: 'C', html: '<span class="math">3x - 5y = 4</span>' },
            { id: 'D', html: '<span class="math">-' + frac('3', '5') + 'x + y = 4</span>' }
          ],
          ans: ['A'],
          optionFeedback: {
            A: 'Correct! Multiplying by 5 gives -3x + 5y = 20, and multiplying by -1 makes A positive: 3x - 5y = -20.',
            B: 'Sign error on the right side: if you keep -3x + 5y, the right side stays +20, not -20.',
            C: 'You multiplied the left side by 5, but forgot to multiply 4 on the right side by 5!',
            D: 'Standard form requires integer coefficients (no fractions).'
          },
          explain: 'Multiply by -5 to clear the fraction and make A > 0: 3x - 5y = -20.'
        },
        {
          id: 'm2q2_2', multi: false, kind: 'mc',
          prompt: 'Write <span class="math">5x - 2y = 12</span> in slope-intercept form.',
          options: [
            { id: 'A', html: '<span class="math">y = ' + frac('5', '2') + 'x - 6</span>' },
            { id: 'B', html: '<span class="math">y = -' + frac('5', '2') + 'x - 6</span>' },
            { id: 'C', html: '<span class="math">y = ' + frac('5', '2') + 'x + 6</span>' },
            { id: 'D', html: '<span class="math">y = ' + frac('2', '5') + 'x - 6</span>' }
          ],
          ans: ['A'],
          optionFeedback: {
            A: 'Correct! -2y = -5x + 12 → divide by -2 → y = (5/2)x - 6.',
            B: 'Sign error dividing -5x by -2: negatives cancel to +5/2!',
            C: 'Sign error dividing +12 by -2: +12 / -2 = -6, not +6.',
            D: 'You inverted the slope fraction (2/5 instead of 5/2).'
          },
          explain: '-2y = -5x + 12 → y = (5/2)x - 6.'
        },
        {
          id: 'm2q2_3', multi: true, kind: 'mc',
          prompt: 'Select ALL equations that model the line passing through <span class="math">(-4, 2)</span> and <span class="math">(2, 5)</span> shown below.',
          svgPrompt: { kind: 'linear', m: 0.5, b: 4, range: 6, points: [{x:-4,y:2},{x:2,y:5}] },
          options: [
            { id: 'A', html: '<span class="math">y - 5 = ' + frac('1', '2') + '(x - 2)</span>' },
            { id: 'B', html: '<span class="math">y - 2 = ' + frac('1', '2') + '(x + 4)</span>' },
            { id: 'C', html: '<span class="math">y + 5 = ' + frac('1', '2') + '(x + 2)</span>' },
            { id: 'D', html: '<span class="math">y - 5 = 2(x - 2)</span>' },
            { id: 'E', html: '<span class="math">y - 2 = ' + frac('1', '2') + '(x - 4)</span>' }
          ],
          ans: ['A', 'B'],
          optionFeedback: {
            A: 'Correct! Slope = (5 - 2)/(2 - (-4)) = 3/6 = 1/2, using point (2, 5).',
            B: 'Correct! Same slope 1/2, using point (-4, 2) → x - (-4) = x + 4.',
            C: 'Point-slope subtracts (2, 5), giving y - 5 and x - 2, not +5 and +2.',
            D: 'You inverted the slope (rise/run = 3/6 = 1/2, not 6/3 = 2).',
            E: 'For (-4, 2), x - (-4) becomes (x + 4), not (x - 4).'
          },
          explain: 'Slope is 1/2; both (2, 5) and (-4, 2) give valid point-slope equations A and B.'
        },
        {
          id: 'm2q2_4', multi: false, kind: 'mc',
          prompt: '<strong>ELEVATOR:</strong> A cargo lift descends at a constant rate. After 2 seconds its height is 96 ft; after 5 seconds its height is 48 ft. Which equation models height <span class="math">h</span> at time <span class="math">t</span> seconds?',
          options: [
            { id: 'A', html: '<span class="math">h = -16t + 128</span>' },
            { id: 'B', html: '<span class="math">h = -48t + 192</span>' },
            { id: 'C', html: '<span class="math">h = 16t + 64</span>' },
            { id: 'D', html: '<span class="math">h = -16t + 96</span>' }
          ],
          ans: ['A'],
          optionFeedback: {
            A: 'Correct! m = (48 - 96)/(5 - 2) = -48/3 = -16; 96 = -16(2) + b → b = 128.',
            B: 'You forgot to divide Δh = -48 by Δt = 3 seconds!',
            C: 'Since the lift is descending (96 down to 48), slope must be negative (-16), not +16.',
            D: '96 is the height at t = 2 seconds, not the initial height at t = 0 (which is 128).'
          },
          explain: 'm = -16 ft/s and h(0) = 96 + 32 = 128 → h = -16t + 128.'
        },
        {
          id: 'm2q2_5', multi: true, kind: 'mc',
          prompt: 'Given points <span class="math">(3, 1)</span> and <span class="math">(-1, 13)</span>, choose <strong>EXACTLY 2</strong> equations that represent this line.',
          options: [
            { id: 'A', html: '<span class="math">y = -3x + 10</span>' },
            { id: 'B', html: '<span class="math">y - 1 = -3(x - 3)</span>' },
            { id: 'C', html: '<span class="math">y = 3x - 8</span>' },
            { id: 'D', html: '<span class="math">3x - y = 10</span>' },
            { id: 'E', html: '<span class="math">y - 1 = -' + frac('1', '3') + '(x - 3)</span>' }
          ],
          ans: ['A', 'B'],
          optionFeedback: {
            A: 'Correct! Slope = (13 - 1)/(-1 - 3) = 12/-4 = -3, and 1 = -3(3) + 10 → y = -3x + 10.',
            B: 'Correct! Point-slope with m = -3 and (3, 1) is y - 1 = -3(x - 3).',
            C: 'Slope is -3, not +3 (plugging (-1, 13) gives -11 ≠ 13).',
            D: 'Moving -3x from y = -3x + 10 gives 3x + y = 10, not 3x - y = 10.',
            E: 'You inverted Δx/Δy instead of Δy/Δx = 12/-4 = -3.'
          },
          explain: 'm = -3 and b = 10 gives y = -3x + 10 and y - 1 = -3(x - 3).'
        },
        {
          id: 'm2q2_6', multi: false, kind: 'mc',
          prompt: 'Find the slope of a line perpendicular to <span class="math">3x + 4y = 12</span>.',
          options: [
            { id: 'A', html: frac('4', '3') },
            { id: 'B', html: frac('-3', '4') },
            { id: 'C', html: frac('-4', '3') },
            { id: 'D', html: frac('3', '4') }
          ],
          ans: ['A'],
          optionFeedback: {
            A: 'Correct! The given line has slope -3/4, so the opposite reciprocal is +4/3.',
            B: '-3/4 is the parallel slope, not perpendicular.',
            C: 'Opposite reciprocal flips BOTH the fraction AND the sign (-3/4 → +4/3).',
            D: 'You negated -3/4 without taking the reciprocal.'
          },
          explain: 'y = (-3/4)x + 3 has slope -3/4; perpendicular slope is +4/3.'
        },
        {
          id: 'm2q2_7', multi: false, kind: 'mc',
          prompt: 'What are the x- and y-intercepts of <span class="math">4x - 6y = 24</span>?',
          options: [
            { id: 'A', html: 'x-int (6, 0); y-int (0, -4)' },
            { id: 'B', html: 'x-int (-4, 0); y-int (0, 6)' },
            { id: 'C', html: 'x-int (6, 0); y-int (0, 4)' },
            { id: 'D', html: 'x-int (4, 0); y-int (0, -6)' }
          ],
          ans: ['A'],
          optionFeedback: {
            A: 'Correct! Set y = 0 → 4x = 24 → x = 6; set x = 0 → -6y = 24 → y = -4.',
            B: 'You swapped the x-intercept and y-intercept.',
            C: 'Sign error on y-intercept: 24 / -6 = -4, not +4.',
            D: 'You used the coefficients 4 and -6 instead of dividing 24 by them.'
          },
          explain: 'x = 24/4 = 6 and y = 24/-6 = -4.'
        },
        {
          id: 'm2q2_8', multi: false, kind: 'mc',
          prompt: 'Rewrite <span class="math">y = -' + frac('2', '7') + 'x + 3</span> in integer Standard Form <span class="math">Ax + By = C</span> with <span class="math">A &gt; 0</span>.',
          options: [
            { id: 'A', html: '<span class="math">2x + 7y = 21</span>' },
            { id: 'B', html: '<span class="math">2x + 7y = 3</span>' },
            { id: 'C', html: '<span class="math">2x - 7y = 21</span>' },
            { id: 'D', html: '<span class="math">-2x + 7y = 21</span>' }
          ],
          ans: ['A'],
          optionFeedback: {
            A: 'Correct! Multiply by 7 → 7y = -2x + 21 → add 2x → 2x + 7y = 21.',
            B: 'Multiply ALL terms by 7, including 3 (7·3 = 21).',
            C: 'Sign error on 7y.',
            D: 'Adding 2x to both sides changes -2x to +2x.'
          },
          explain: '7y = -2x + 21 → 2x + 7y = 21.'
        },
        {
          id: 'm2q2_9', multi: false, kind: 'mc',
          prompt: 'A line passes through <span class="math">(4, -2)</span> with slope <span class="math">0</span>. What is its equation?',
          options: [
            { id: 'A', html: '<span class="math">y = -2</span>' },
            { id: 'B', html: '<span class="math">x = 4</span>' },
            { id: 'C', html: '<span class="math">y = 4</span>' },
            { id: 'D', html: '<span class="math">x = -2</span>' }
          ],
          ans: ['A'],
          optionFeedback: {
            A: 'Correct! Slope 0 is a horizontal line y = k passing through y = -2.',
            B: 'x = 4 is a vertical line (undefined slope), not slope 0.',
            C: 'Use the y-coordinate (-2), not the x-coordinate (4).',
            D: 'Horizontal lines have equations y = constant, not x = constant.'
          },
          explain: 'Slope 0 means horizontal: y = -2.'
        },
        {
          id: 'm2q2_10', multi: false, kind: 'mc',
          prompt: 'Which point-slope equation passes through <span class="math">(-3, -7)</span> with slope <span class="math">5</span>?',
          options: [
            { id: 'A', html: '<span class="math">y + 7 = 5(x + 3)</span>' },
            { id: 'B', html: '<span class="math">y - 7 = 5(x - 3)</span>' },
            { id: 'C', html: '<span class="math">y + 3 = 5(x + 7)</span>' },
            { id: 'D', html: '<span class="math">y - 7 = 5(x + 3)</span>' }
          ],
          ans: ['A'],
          optionFeedback: {
            A: 'Correct! y - (-7) = y + 7 and x - (-3) = x + 3.',
            B: 'Minus a negative turns into plus: -(-7) = +7 and -(-3) = +3.',
            C: 'You swapped x₁ = -3 and y₁ = -7.',
            D: 'Remember to flip the sign on y₁ = -7 too!'
          },
          explain: 'y - (-7) = 5(x - (-3)) simplifies to y + 7 = 5(x + 3).'
        }
      ]
    },
    {
      id: 'sec3',
      title: '03 · Systems of Equations & Inequalities',
      subtitle: 'Classify systems, solve 2×2 and 3×3 systems, and graph systems of inequalities.',
      concepts: [
        { id: 'c3_2x2', label: '1. 2×2 Systems & Classification', manipId: 'm2_sys2', qIds: ['m2p3_1', 'm2p3_2', 'm2p3_3'] },
        { id: 'c3_3x3', label: '2. 3×3 Linear Systems', manipId: 'm2_sys3', qIds: ['m2p3_4', 'm2p3_5'] },
        { id: 'c3_sysineq', label: '3. Systems of Inequalities', manipId: 'm2_sysineq', qIds: ['m2p3_6', 'm2p3_7'] }
      ],
      practice: [
        {
          id: 'm2p3_1', tag: 'System Classification',
          prompt: 'Match each system type to the number of solutions.',
          type: 'multi_input',
          fields: [
            { key: 'ci', label: 'Consistent & Independent', kind: 'select', options: ['', 'Exactly one solution', 'Infinitely many solutions', 'No solutions'], ans: 'Exactly one solution' },
            { key: 'cd', label: 'Consistent & Dependent', kind: 'select', options: ['', 'Exactly one solution', 'Infinitely many solutions', 'No solutions'], ans: 'Infinitely many solutions' },
            { key: 'inc', label: 'Inconsistent', kind: 'select', options: ['', 'Exactly one solution', 'Infinitely many solutions', 'No solutions'], ans: 'No solutions' }
          ],
          hint: 'Independent = crosses once; Dependent = same line; Inconsistent = parallel.',
          explain: 'C&I → 1 solution, C&D → ∞ solutions, Inconsistent → 0 solutions.'
        },
        {
          id: 'm2p3_2', tag: 'Substitution Method',
          prompt: 'Solve <span class="math">2x + 3y = 14</span> and <span class="math">x = 5 - y</span>.',
          type: 'multi_input',
          fields: [
            { key: 'x', label: 'x =', placeholder: '1', ans: 1 },
            { key: 'y', label: 'y =', placeholder: '4', ans: 4 }
          ],
          hint: '2(5 - y) + 3y = 14 → 10 + y = 14 → y = 4, then x = 5 - 4 = 1.',
          explain: 'y = 4 and x = 1.'
        },
        {
          id: 'm2p3_3', tag: 'Break-Even Business Model',
          prompt: 'Income is <span class="math">y = 22x - 90</span> and cost is <span class="math">y = 14x + 150</span>. How many items <span class="math">x</span> to break even?',
          type: 'multi_input',
          fields: [{ key: 'x', label: 'Items x =', placeholder: '30', ans: 30 }],
          hint: 'Set 22x - 90 = 14x + 150 → 8x = 240.',
          explain: '8x = 240 → x = 30 items.'
        },
        {
          id: 'm2p3_4', tag: '3×3 System Step 1',
          prompt: 'For <span class="math">x + y + z = 7</span> and <span class="math">x + y - z = 3</span>, add the two equations to find <span class="math">z</span> first by subtracting them!',
          type: 'multi_input',
          fields: [{ key: 'z', label: 'z =', placeholder: '2', ans: 2 }],
          hint: '(x + y + z) - (x + y - z) = 7 - 3 → 2z = 4 → z = 2.',
          explain: '2z = 4 → z = 2.'
        },
        {
          id: 'm2p3_5', tag: 'Finish 3×3 System',
          prompt: 'If <span class="math">x + y + 2 = 7</span> and <span class="math">x - y + 2 = 1</span>, find <span class="math">x</span> and <span class="math">y</span>.',
          type: 'multi_input',
          fields: [
            { key: 'x', label: 'x =', placeholder: '2', ans: 2 },
            { key: 'y', label: 'y =', placeholder: '3', ans: 3 }
          ],
          hint: 'x + y = 5 and x - y = -1 → add them: 2x = 4 → x = 2, y = 3.',
          explain: 'x = 2, y = 3, z = 2.'
        },
        {
          id: 'm2p3_6', tag: 'Parallel Boundaries System',
          prompt: 'Consider the system <span class="math">x + y &lt; 3</span> AND <span class="math">x + y &gt; -1</span>. Pick where the overlap is.',
          type: 'multi_input',
          fields: [
            { key: 'region', label: 'Shaded region', kind: 'select', options: ['', 'Strip BETWEEN the two parallel lines', 'Above both lines', 'Below both lines', 'No solution'], ans: 'Strip BETWEEN the two parallel lines' }
          ],
          hint: 'Test (0, 0): 0 < 3 (TRUE) and 0 > -1 (TRUE), so the strip containing (0, 0) between the lines is shaded!',
          explain: 'Shading below x + y = 3 and above x + y = -1 overlaps as the strip between them.'
        },
        {
          id: 'm2p3_7', tag: 'Test Point in System of Inequalities',
          prompt: 'Is <span class="math">(1, 3)</span> a solution to BOTH <span class="math">x - 2y &lt; -3</span> and <span class="math">x + y &gt; 2</span>?',
          type: 'multi_input',
          fields: [
            { key: 'ok', label: 'Solution?', kind: 'select', options: ['', 'YES', 'NO'], ans: 'YES' }
          ],
          hint: '1 - 6 = -5 < -3 (TRUE) and 1 + 3 = 4 > 2 (TRUE).',
          explain: 'Both inequalities are true at (1, 3).'
        }
      ],
      quiz: [
        {
          id: 'm2q3_1', multi: false, kind: 'mc',
          prompt: 'Which classification matches a system with <strong>infinitely many solutions</strong>?',
          options: [
            { id: 'A', html: 'Consistent and Dependent' },
            { id: 'B', html: 'Consistent and Independent' },
            { id: 'C', html: 'Inconsistent' },
            { id: 'D', html: 'Inconsistent and Dependent' }
          ],
          ans: ['A'],
          optionFeedback: {
            A: 'Correct! Consistent means at least one solution; Dependent means the same line overlaps infinitely.',
            B: 'Consistent & Independent means two distinct lines crossing at exactly 1 solution.',
            C: 'Inconsistent means parallel lines with 0 solutions.',
            D: 'Inconsistent systems have no solutions, never infinitely many.'
          },
          explain: 'Infinitely many solutions = Consistent and Dependent.'
        },
        {
          id: 'm2q3_2', multi: false, kind: 'mc',
          prompt: 'Solve the system: <span class="math">2x + 5y = 14</span> and <span class="math">x = 4 - y</span>.',
          options: [
            { id: 'A', html: '<span class="math">x = 2, y = 2</span>' },
            { id: 'B', html: '<span class="math">x = 6, y = -2</span>' },
            { id: 'C', html: '<span class="math">x = -2, y = 6</span>' },
            { id: 'D', html: '<span class="math">x = 3, y = 1</span>' }
          ],
          ans: ['A'],
          optionFeedback: {
            A: 'Correct! 2(4 - y) + 5y = 14 → 8 + 3y = 14 → y = 2 and x = 4 - 2 = 2.',
            B: 'Check 2(6) + 5(-2) = 12 - 10 = 2 ≠ 14.',
            C: 'You subtracted 4 - (-2) = 6 instead of 4 - 2 = 2, or solved 3y = 18 wrong.',
            D: 'Check 2(3) + 5(1) = 11 ≠ 14.'
          },
          explain: 'Substituting x = 4 - y gives 8 + 3y = 14 → y = 2, x = 2.'
        },
        {
          id: 'm2q3_3', multi: false, kind: 'mc',
          prompt: 'Solve the system as an ordered pair in fraction form: <br><span class="math">3x + 2y = 5</span><br><span class="math">6x - 4y = 2</span>',
          options: [
            { id: 'A', html: '<span class="math">(' + frac('1', '2') + ', ' + frac('7', '4') + ')</span>' },
            { id: 'B', html: '<span class="math">(1, 1)</span>' },
            { id: 'C', html: '<span class="math">(' + frac('7', '4') + ', ' + frac('1', '2') + ')</span>' },
            { id: 'D', html: '<span class="math">(' + frac('2', '3') + ', ' + frac('3', '2') + ')</span>' }
          ],
          ans: ['B'],
          optionFeedback: {
            A: 'Check 3(1/2) + 2(7/4) = 1.5 + 3.5 = 5, BUT 6(1/2) - 4(7/4) = 3 - 7 = -4 ≠ 2!',
            B: 'Correct! Multiply top by 2: 6x + 4y = 10; add to 6x - 4y = 2 → 12x = 12 → x = 1, y = 1.',
            C: 'Does not satisfy either equation.',
            D: 'Check 3(2/3) + 2(3/2) = 2 + 3 = 5, but 6(2/3) - 4(3/2) = 4 - 6 = -2 ≠ 2.'
          },
          explain: 'Eliminating y gives 12x = 12 → x = 1, then 3(1) + 2y = 5 → y = 1.'
        },
        {
          id: 'm2q3_4', multi: false, kind: 'mc',
          prompt: 'Solve the system as an ordered pair in fraction form: <br><span class="math">5x + 2y = 3</span><br><span class="math">2x - 6y = 5</span>',
          options: [
            { id: 'A', html: '<span class="math">(' + frac('14', '17') + ', -' + frac('19', '34') + ')</span>' },
            { id: 'B', html: '<span class="math">(' + frac('7', '8') + ', -' + frac('11', '16') + ')</span>' },
            { id: 'C', html: '<span class="math">(-' + frac('19', '34') + ', ' + frac('14', '17') + ')</span>' },
            { id: 'D', html: '<span class="math">(' + frac('14', '17') + ', ' + frac('19', '34') + ')</span>' }
          ],
          ans: ['A'],
          optionFeedback: {
            A: 'Correct! Multiply top by 3: 15x + 6y = 9; add to 2x - 6y = 5 → 17x = 14 → x = 14/17, then 6y = 2(14/17) - 5 = -57/17 → y = -19/34.',
            B: 'Check your elimination sum: 15x + 2x = 17x, not 16x.',
            C: 'You reversed the ordered pair (y, x) instead of (x, y)!',
            D: 'Sign error solving for y: 2y = 3 - 70/17 = -19/17 → y = -19/34 (negative!).'
          },
          explain: '17x = 14 → x = 14/17; y = -19/34.'
        },
        {
          id: 'm2q3_5', multi: false, kind: 'mc',
          prompt: '<strong>BUSINESS:</strong> Maya sells tote bags. Income is <span class="math">y = 24x - 160</span> and costs are <span class="math">y = 14x + 190</span>. How many totes must she sell to break even?',
          options: [
            { id: 'A', html: '35' },
            { id: 'B', html: '3' },
            { id: 'C', html: '38' },
            { id: 'D', html: '350' }
          ],
          ans: ['A'],
          optionFeedback: {
            A: 'Correct! 24x - 160 = 14x + 190 → 10x = 350 → x = 35.',
            B: 'Sign error subtracting 160 from 190 (190 - 160 = 30) instead of adding 160!',
            C: 'You added 24x + 14x = 38x instead of subtracting 14x.',
            D: '350 is 10x—remember to divide by 10!'
          },
          explain: '10x = 350 → x = 35 tote bags.'
        },
        {
          id: 'm2q3_6', multi: false, kind: 'mc', graphOptions: true,
          prompt: 'Which graph represents the system of inequalities: <br><span class="math">3x - 2y &le; 6</span><br><span class="math">x &gt; -1</span>',
          options: [
            {
              id: 'A',
              svg: {
                kind: 'sysIneq', range: 5,
                l1: { a: 3, b: -2, c: 6, op: '<=', dashed: false },
                l2: { a: 1, b: 0, c: -1, op: '>', dashed: true }
              }
            },
            {
              id: 'B',
              svg: {
                kind: 'sysIneq', range: 5,
                l1: { a: 3, b: -2, c: 6, op: '>=', dashed: false },
                l2: { a: 1, b: 0, c: -1, op: '>', dashed: true }
              }
            },
            {
              id: 'C',
              svg: {
                kind: 'sysIneq', range: 5,
                l1: { a: 3, b: -2, c: 6, op: '<=', dashed: true },
                l2: { a: 1, b: 0, c: -1, op: '>', dashed: true }
              }
            },
            {
              id: 'D',
              svg: {
                kind: 'sysIneq', range: 5,
                l1: { a: 3, b: -2, c: 6, op: '<=', dashed: false },
                l2: { a: 1, b: 0, c: -1, op: '<', dashed: true }
              }
            }
          ],
          ans: ['A'],
          optionFeedback: {
            A: 'Correct! 3x - 2y ≤ 6 gives solid line y ≥ (3/2)x - 3 (includes (0,0)), and x > -1 is dashed shading to the right.',
            B: 'You forgot to flip ≤ when dividing by -2 in 3x - 2y ≤ 6 (0 ≤ 6 is TRUE, so (0,0) must be shaded!).',
            C: '3x - 2y ≤ 6 has ≤, so that boundary line must be SOLID, not dashed.',
            D: 'x > -1 shades to the RIGHT of x = -1, not to the left.'
          },
          explain: 'y ≥ 1.5x - 3 (solid, above) and x > -1 (dashed, right) overlap in Graph A.'
        },
        {
          id: 'm2q3_7', multi: false, kind: 'mc',
          prompt: 'Which system of inequalities matches two parallel dashed lines <span class="math">x + y = 3</span> and <span class="math">x + y = -1</span> shaded <strong>strictly between</strong> them?',
          options: [
            { id: 'A', html: '<span class="math">x + y &lt; 3</span> and <span class="math">x + y &gt; -1</span>' },
            { id: 'B', html: '<span class="math">x + y &gt; 3</span> and <span class="math">x + y &gt; -1</span>' },
            { id: 'C', html: '<span class="math">x + y &lt; 3</span> and <span class="math">x + y &lt; -1</span>' },
            { id: 'D', html: '<span class="math">x + y &gt; 3</span> and <span class="math">x + y &lt; -1</span>' }
          ],
          ans: ['A'],
          optionFeedback: {
            A: 'Correct! Below 3 (< 3) and above -1 (> -1) captures the strip between -1 and 3.',
            B: 'Greater than 3 AND greater than -1 overlaps only ABOVE 3.',
            C: 'Less than 3 AND less than -1 overlaps only BELOW -1.',
            D: 'No number can be simultaneously > 3 and < -1 (no solution).'
          },
          explain: '-1 < x + y < 3 shades between the parallel dashed lines.'
        },
        {
          id: 'm2q3_8', multi: false, kind: 'mc',
          prompt: 'What is the solution to this 3×3 system?<br><span class="math">x + y + z = 6<br>x - y + z = 2<br>x + y - z = 0</span>',
          options: [
            { id: 'A', html: '(1, 2, 3)' },
            { id: 'B', html: '(3, 2, 1)' },
            { id: 'C', html: '(2, 2, 2)' },
            { id: 'D', html: '(1, 3, 2)' }
          ],
          ans: ['A'],
          optionFeedback: {
            A: 'Correct! Subtracting eq 3 from eq 1 gives 2z = 6 → z = 3; subtracting eq 2 from eq 1 gives 2y = 4 → y = 2; then x = 6 - 2 - 3 = 1.',
            B: 'You reversed (x, y, z) as (z, y, x): check 3 + 2 - 1 = 4 ≠ 0.',
            C: 'Check eq 2: 2 - 2 + 2 = 2, and eq 3: 2 + 2 - 2 = 2 ≠ 0.',
            D: 'You swapped y and z: check eq 2: 1 - 3 + 2 = 0 ≠ 2.'
          },
          explain: '2z = 6 → z = 3; 2y = 4 → y = 2; x = 1 → (1, 2, 3).'
        },
        {
          id: 'm2q3_9', multi: false, kind: 'mc',
          prompt: 'Complete the inequalities for the shaded overlap containing <span class="math">(0, 3)</span> bounded by dashed lines <span class="math">x - 2y = -4</span> and <span class="math">x + y = 2</span>:',
          svgPrompt: {
            kind: 'sysIneq', range: 5,
            l1: { a: 1, b: -2, c: -4, op: '<', dashed: true },
            l2: { a: 1, b: 1, c: 2, op: '>', dashed: true }
          },
          options: [
            { id: 'A', html: '<span class="math">x - 2y &lt; -4</span> and <span class="math">x + y &gt; 2</span>' },
            { id: 'B', html: '<span class="math">x - 2y &gt; -4</span> and <span class="math">x + y &gt; 2</span>' },
            { id: 'C', html: '<span class="math">x - 2y &lt; -4</span> and <span class="math">x + y &lt; 2</span>' },
            { id: 'D', html: '<span class="math">x - 2y &gt; -4</span> and <span class="math">x + y &lt; 2</span>' }
          ],
          ans: ['A'],
          optionFeedback: {
            A: 'Correct! Test (0, 3) inside the shaded region: 0 - 6 = -6 < -4 (TRUE) and 0 + 3 = 3 > 2 (TRUE).',
            B: 'At (0, 3): 0 - 6 = -6 is NOT > -4.',
            C: 'At (0, 3): 0 + 3 = 3 is NOT < 2.',
            D: 'Both inequality signs are reversed from the shaded region.'
          },
          explain: 'Testing (0, 3) in the shaded region verifies x - 2y < -4 and x + y > 2.'
        },
        {
          id: 'm2q3_10', multi: false, kind: 'mc',
          prompt: 'Classify the system <span class="math">2x - 4y = 8</span> and <span class="math">x - 2y = 5</span>.',
          options: [
            { id: 'A', html: 'Inconsistent (no solutions)' },
            { id: 'B', html: 'Consistent and Independent (one solution)' },
            { id: 'C', html: 'Consistent and Dependent (infinitely many solutions)' },
            { id: 'D', html: 'Two solutions' }
          ],
          ans: ['A'],
          optionFeedback: {
            A: 'Correct! Dividing the first equation by 2 gives x - 2y = 4 while the second is x - 2y = 5—parallel lines with no intersection.',
            B: 'Both lines have slope +1/2, so they never cross at one point.',
            C: 'Their y-intercepts differ (-2 vs -2.5), so they are parallel, not the same line.',
            D: 'Two straight lines can never intersect at exactly two points.'
          },
          explain: 'x - 2y = 4 and x - 2y = 5 are parallel (4 ≠ 5), so the system is Inconsistent.'
        }
      ]
    }
  ],

  // Diagnostic Test: 15 questions (5 per section)
  diagnostic: [
    {
      num: 1, section: 'sec1', multi: false, kind: 'mc',
      prompt: 'Solve <span class="math">4(2x - 3) - 2(x + 5) = 2</span>.',
      options: [
        { id: 'A', html: '<span class="math">x = 4</span>' },
        { id: 'B', html: '<span class="math">x = ' + frac('2', '3') + '</span>' },
        { id: 'C', html: '<span class="math">x = -' + frac('10', '3') + '</span>' },
        { id: 'D', html: '<span class="math">x = 3</span>' }
      ],
      ans: ['A'],
      optionFeedback: {
        A: 'Correct! 8x - 12 - 2x - 10 = 2 → 6x - 22 = 2 → 6x = 24 → x = 4.',
        B: 'Sign error distributing -2 to +5: -2(+5) = -10, not +10.',
        C: 'You subtracted 22 from 2 instead of adding 22.',
        D: 'Check 4(6-3) - 2(3+5) = 12 - 16 = -4 ≠ 2.'
      },
      explain: '6x - 22 = 2 → 6x = 24 → x = 4.'
    },
    {
      num: 2, section: 'sec1', multi: false, kind: 'mc',
      prompt: 'Solve <span class="math">-5(x - 2) &lt; 15</span>.',
      options: [
        { id: 'A', html: '<span class="math">x &gt; -1</span>' },
        { id: 'B', html: '<span class="math">x &lt; -1</span>' },
        { id: 'C', html: '<span class="math">x &gt; -5</span>' },
        { id: 'D', html: '<span class="math">x &lt; 5</span>' }
      ],
      ans: ['A'],
      optionFeedback: {
        A: 'Correct! Dividing by -5 flips < to >: x - 2 > -3 → x > -1.',
        B: 'Forgot to flip < to > when dividing by -5!',
        C: 'Add 2 to -3 (-3 + 2 = -1), do not subtract 2 (-5).',
        D: 'Sign error dividing 15 by -5 (15/-5 = -3, not +3).'
      },
      explain: 'Divide by -5 and flip: x - 2 > -3 → x > -1.'
    },
    {
      num: 3, section: 'sec1', multi: false, kind: 'mc',
      prompt: 'Solve <span class="math">V = ' + frac('1', '3') + 'r<sup>2</sup>h</span> for <span class="math">h</span> when <span class="math">r = 3</span> (leave <span class="math">&pi;</span> out—assume formula <span class="math">V = ' + frac('1', '3') + 'b<sup>2</sup>h</span> with <span class="math">b = 3</span>).',
      options: [
        { id: 'A', html: '<span class="math">h = ' + frac('V', '3') + '</span>' },
        { id: 'B', html: '<span class="math">h = 3V</span>' },
        { id: 'C', html: '<span class="math">h = ' + frac('V', '9') + '</span>' },
        { id: 'D', html: '<span class="math">h = V - 3</span>' }
      ],
      ans: ['A'],
      optionFeedback: {
        A: 'Correct! (1/3)(3²)h = (1/3)(9)h = 3h → V = 3h → h = V/3.',
        B: 'You multiplied by 3 instead of dividing by 3.',
        C: 'You forgot to multiply 3² = 9 by 1/3.',
        D: 'Undo multiplication by dividing, not subtracting.'
      },
      explain: 'V = (1/3)(9)h = 3h → h = V/3.'
    },
    {
      num: 4, section: 'sec1', multi: true, kind: 'mc',
      prompt: 'Choose <strong>EXACTLY 2</strong> equations used to solve <span class="math">4|x + 1| - 4 = 8x + 12</span>.',
      options: [
        { id: 'A', html: '<span class="math">x + 1 = 2x + 4</span>' },
        { id: 'B', html: '<span class="math">x + 1 = -2x - 4</span>' },
        { id: 'C', html: '<span class="math">x + 1 = -2x + 4</span>' },
        { id: 'D', html: '<span class="math">x + 1 = 2x + 2</span>' },
        { id: 'E', html: '<span class="math">x - 1 = 2x + 4</span>' }
      ],
      ans: ['A', 'B'],
      optionFeedback: {
        A: 'Correct! 4|x + 1| = 8x + 16 → |x + 1| = 2x + 4 → Case 1: x + 1 = 2x + 4.',
        B: 'Correct! Case 2 negates both terms: x + 1 = -(2x + 4) = -2x - 4.',
        C: 'Distribute the negative to +4 as well: -(2x + 4) = -2x - 4, not +4.',
        D: 'Isolate |x + 1| first: adding 4 to 12 gives 16, then 16/4 = 4, not 2.',
        E: 'Keep x + 1 inside the absolute value bars unchanged.'
      },
      explain: '|x + 1| = 2x + 4 splits into x + 1 = 2x + 4 and x + 1 = -2x - 4.'
    },
    {
      num: 5, section: 'sec1', multi: false, kind: 'mc',
      prompt: 'Solve <span class="math">|2x - 6| &le; 4</span>.',
      options: [
        { id: 'A', html: '<span class="math">1 &le; x &le; 5</span>' },
        { id: 'B', html: '<span class="math">x &le; 1 or x &ge; 5</span>' },
        { id: 'C', html: '<span class="math">-5 &le; x &le; -1</span>' },
        { id: 'D', html: '<span class="math">1 &lt; x &lt; 5</span>' }
      ],
      ans: ['A'],
      optionFeedback: {
        A: 'Correct! -4 ≤ 2x - 6 ≤ 4 → 2 ≤ 2x ≤ 10 → 1 ≤ x ≤ 5.',
        B: '≤ gives an AND (between) interval, not outward OR rays.',
        C: 'Add +6 across the inequality, don’t subtract 6.',
        D: '≤ includes the endpoints 1 and 5.'
      },
      explain: '-4 ≤ 2x - 6 ≤ 4 → 1 ≤ x ≤ 5.'
    },
    {
      num: 6, section: 'sec2', multi: false, kind: 'mc',
      prompt: 'Convert <span class="math">y + ' + frac('2', '3') + 'x = 5</span> to integer Standard Form <span class="math">Ax + By = C</span>.',
      options: [
        { id: 'A', html: '<span class="math">2x + 3y = 15</span>' },
        { id: 'B', html: '<span class="math">2x + 3y = 5</span>' },
        { id: 'C', html: '<span class="math">2x - 3y = 15</span>' },
        { id: 'D', html: '<span class="math">3x + 2y = 15</span>' }
      ],
      ans: ['A'],
      optionFeedback: {
        A: 'Correct! Multiply every term by 3: 3y + 2x = 15 → 2x + 3y = 15.',
        B: 'Remember to multiply 5 by 3 as well (5·3 = 15).',
        C: '+3y stays +3y.',
        D: 'Don’t swap the coefficients of x and y.'
      },
      explain: 'Multiply by 3 → 2x + 3y = 15.'
    },
    {
      num: 7, section: 'sec2', multi: false, kind: 'mc',
      prompt: 'Rewrite <span class="math">6x - 3y = 15</span> in slope-intercept form.',
      options: [
        { id: 'A', html: '<span class="math">y = 2x - 5</span>' },
        { id: 'B', html: '<span class="math">y = -2x - 5</span>' },
        { id: 'C', html: '<span class="math">y = 2x + 5</span>' },
        { id: 'D', html: '<span class="math">y = -2x + 5</span>' }
      ],
      ans: ['A'],
      optionFeedback: {
        A: 'Correct! -3y = -6x + 15 → divide by -3 → y = 2x - 5.',
        B: 'Negatives cancel when dividing -6x by -3 (+2x).',
        C: '+15 divided by -3 is -5, not +5.',
        D: 'Both signs were flipped incorrectly.'
      },
      explain: '-3y = -6x + 15 → y = 2x - 5.'
    },
    {
      num: 8, section: 'sec2', multi: true, kind: 'mc',
      prompt: 'Choose <strong>EXACTLY 2</strong> equations representing the line through <span class="math">(1, 4)</span> and <span class="math">(3, 10)</span>.',
      options: [
        { id: 'A', html: '<span class="math">y = 3x + 1</span>' },
        { id: 'B', html: '<span class="math">y - 4 = 3(x - 1)</span>' },
        { id: 'C', html: '<span class="math">y - 10 = ' + frac('1', '3') + '(x - 3)</span>' },
        { id: 'D', html: '<span class="math">y + 4 = 3(x + 1)</span>' },
        { id: 'E', html: '<span class="math">3x + y = 1</span>' }
      ],
      ans: ['A', 'B'],
      optionFeedback: {
        A: 'Correct! Slope = (10 - 4)/(3 - 1) = 3; 4 = 3(1) + 1 → y = 3x + 1.',
        B: 'Correct! Point-slope with m = 3 and (1, 4) is y - 4 = 3(x - 1).',
        C: 'Slope is (10 - 4)/(3 - 1) = 3, not 1/3.',
        D: 'Point-slope subtracts positive coordinates: y - 4 and x - 1, not +.',
        E: 'Standard form for y = 3x + 1 is 3x - y = -1, not 3x + y = 1.'
      },
      explain: 'm = 3, b = 1 → y = 3x + 1 and y - 4 = 3(x - 1).'
    },
    {
      num: 9, section: 'sec2', multi: false, kind: 'mc',
      prompt: 'A car travels at constant speed: after 2 hr it is 130 mi from home; after 5 hr it is 310 mi from home. Which equation models distance <span class="math">d</span> after <span class="math">t</span> hours?',
      options: [
        { id: 'A', html: '<span class="math">d = 60t + 10</span>' },
        { id: 'B', html: '<span class="math">d = 60t + 130</span>' },
        { id: 'C', html: '<span class="math">d = 180t - 230</span>' },
        { id: 'D', html: '<span class="math">d = 60t - 10</span>' }
      ],
      ans: ['A'],
      optionFeedback: {
        A: 'Correct! m = (310 - 130)/(5 - 2) = 180/3 = 60; 130 = 60(2) + b → b = 10.',
        B: '130 is the distance at t = 2, not t = 0.',
        C: 'Divide Δd = 180 by Δt = 3 hours to get speed 60 mph.',
        D: '130 - 120 = +10, not -10.'
      },
      explain: 'm = 60 and d(0) = 130 - 120 = 10 → d = 60t + 10.'
    },
    {
      num: 10, section: 'sec2', multi: false, kind: 'mc',
      prompt: 'Which point-slope form uses <span class="math">(-5, 2)</span> with slope <span class="math">-' + frac('3', '4') + '</span>?',
      options: [
        { id: 'A', html: '<span class="math">y - 2 = -' + frac('3', '4') + '(x + 5)</span>' },
        { id: 'B', html: '<span class="math">y + 2 = -' + frac('3', '4') + '(x - 5)</span>' },
        { id: 'C', html: '<span class="math">y - 2 = -' + frac('3', '4') + '(x - 5)</span>' },
        { id: 'D', html: '<span class="math">y + 5 = -' + frac('3', '4') + '(x - 2)</span>' }
      ],
      ans: ['A'],
      optionFeedback: {
        A: 'Correct! y - 2 = (-3/4)(x - (-5)) = (-3/4)(x + 5).',
        B: 'You flipped the signs of both coordinates backwards.',
        C: 'x - (-5) becomes x + 5, not x - 5.',
        D: 'You swapped x₁ = -5 and y₁ = 2.'
      },
      explain: 'y - 2 = (-3/4)(x + 5).'
    },
    {
      num: 11, section: 'sec3', multi: false, kind: 'mc',
      prompt: 'Which system type has <strong>no solutions</strong>?',
      options: [
        { id: 'A', html: 'Inconsistent' },
        { id: 'B', html: 'Consistent and Independent' },
        { id: 'C', html: 'Consistent and Dependent' },
        { id: 'D', html: 'Dependent and Independent' }
      ],
      ans: ['A'],
      optionFeedback: {
        A: 'Correct! Parallel lines never intersect, so the system is Inconsistent (0 solutions).',
        B: 'Consistent & Independent has 1 unique solution.',
        C: 'Consistent & Dependent has infinitely many solutions.',
        D: 'A system cannot be both dependent and independent.'
      },
      explain: 'No solutions = Inconsistent.'
    },
    {
      num: 12, section: 'sec3', multi: false, kind: 'mc',
      prompt: 'Solve: <span class="math">3x - 2y = 12</span> and <span class="math">y = x - 4</span>.',
      options: [
        { id: 'A', html: '(4, 0)' },
        { id: 'B', html: '(0, 4)' },
        { id: 'C', html: '(2, -2)' },
        { id: 'D', html: '(8, 4)' }
      ],
      ans: ['A'],
      optionFeedback: {
        A: 'Correct! 3x - 2(x - 4) = 12 → x + 8 = 12 → x = 4, y = 4 - 4 = 0.',
        B: 'Check 3(0) - 2(4) = -8 ≠ 12.',
        C: 'Sign error distributing -2(-4): -2(-4) = +8, not -8!',
        D: 'Check 3(8) - 2(4) = 16 ≠ 12.'
      },
      explain: '3x - 2x + 8 = 12 → x = 4, y = 0.'
    },
    {
      num: 13, section: 'sec3', multi: false, kind: 'mc',
      prompt: 'Solve the system: <span class="math">3x + 4y = 2</span> and <span class="math">5x - 2y = 12</span>.',
      options: [
        { id: 'A', html: '<span class="math">(2, -1)</span>' },
        { id: 'B', html: '<span class="math">(-1, 2)</span>' },
        { id: 'C', html: '<span class="math">(2, 1)</span>' },
        { id: 'D', html: '<span class="math">(1, -' + frac('1', '4') + ')</span>' }
      ],
      ans: ['A'],
      optionFeedback: {
        A: 'Correct! Multiply bottom by 2: 10x - 4y = 24; add to 3x + 4y = 2 → 13x = 26 → x = 2, y = -1.',
        B: 'Reversed (y, x) instead of (x, y).',
        C: 'Sign error on y: 6 + 4y = 2 → 4y = -4 → y = -1, not +1.',
        D: 'Check 5(1) - 2(-1/4) = 5.5 ≠ 12.'
      },
      explain: '13x = 26 → x = 2, y = -1.'
    },
    {
      num: 14, section: 'sec3', multi: false, kind: 'mc', graphOptions: true,
      prompt: 'Which graph represents <span class="math">x + y &le; 2</span> and <span class="math">y &gt; -1</span>?',
      options: [
        {
          id: 'A',
          svg: {
            kind: 'sysIneq', range: 5,
            l1: { a: 1, b: 1, c: 2, op: '<=', dashed: false },
            l2: { a: 0, b: 1, c: -1, op: '>', dashed: true }
          }
        },
        {
          id: 'B',
          svg: {
            kind: 'sysIneq', range: 5,
            l1: { a: 1, b: 1, c: 2, op: '>=', dashed: false },
            l2: { a: 0, b: 1, c: -1, op: '>', dashed: true }
          }
        },
        {
          id: 'C',
          svg: {
            kind: 'sysIneq', range: 5,
            l1: { a: 1, b: 1, c: 2, op: '<=', dashed: true },
            l2: { a: 0, b: 1, c: -1, op: '>', dashed: false }
          }
        },
        {
          id: 'D',
          svg: {
            kind: 'sysIneq', range: 5,
            l1: { a: 1, b: 1, c: 2, op: '<=', dashed: false },
            l2: { a: 0, b: 1, c: -1, op: '<', dashed: true }
          }
        }
      ],
      ans: ['A'],
      optionFeedback: {
        A: 'Correct! x + y ≤ 2 is solid and shaded below (includes (0,0)), while y > -1 is dashed and shaded above.',
        B: 'Test (0, 0) in x + y ≤ 2: 0 ≤ 2 is TRUE, so shade BELOW x + y = 2, not above.',
        C: 'Boundary line types are swapped: ≤ is SOLID and > is DASHED.',
        D: 'y > -1 shades ABOVE y = -1, not below.'
      },
      explain: 'Solid below x + y = 2 and dashed above y = -1.'
    },
    {
      num: 15, section: 'sec3', multi: false, kind: 'mc',
      prompt: 'Solve the 3×3 system:<br><span class="math">x + y + z = 5<br>x - y + z = 3<br>x + y - z = 1</span>',
      options: [
        { id: 'A', html: '(2, 1, 2)' },
        { id: 'B', html: '(1, 2, 2)' },
        { id: 'C', html: '(2, 2, 1)' },
        { id: 'D', html: '(3, 1, 1)' }
      ],
      ans: ['A'],
      optionFeedback: {
        A: 'Correct! Eq1 - Eq3 gives 2z = 4 → z = 2; Eq1 - Eq2 gives 2y = 2 → y = 1; x = 5 - 1 - 2 = 2.',
        B: 'Check Eq2: 1 - 2 + 2 = 1 ≠ 3.',
        C: 'Check Eq3: 2 + 2 - 1 = 3 ≠ 1.',
        D: 'Check Eq2: 3 - 1 + 1 = 3, and Eq3: 3 + 1 - 1 = 3 ≠ 1.'
      },
      explain: 'z = 2, y = 1, x = 2 → (2, 1, 2).'
    }
  ],

  // Practice Test A: 20 questions modeling Mod 2 Exam Blueprint (zero verbatim overlap)
  testA: {
    id: 'testA',
    title: 'Practice Test A',
    subtitle: '20 questions covering all Module 2 skills.',
    items: [
      {
        num: 1, section: 'sec1', multi: false, kind: 'mc',
        prompt: 'Solve <span class="math">3(4x - 5) - 2(3x - 4) = 29</span>. Round to the nearest hundredth if needed.',
        options: [
          { id: 'A', html: '<span class="math">x = 6</span>' },
          { id: 'B', html: '<span class="math">x = ' + frac('10', '3') + '</span>' },
          { id: 'C', html: '<span class="math">x = ' + frac('22', '3') + '</span>' },
          { id: 'D', html: '<span class="math">x = 2</span>' }
        ],
        ans: ['A'],
        optionFeedback: {
          A: 'Correct! 12x - 15 - 6x + 8 = 29 → 6x - 7 = 29 → 6x = 36 → x = 6.',
          B: 'Sign error distributing -2(-4): (-2)(-4) = +8, not -8! Using -8 gives 6x - 23 = 29 or adding wrong.',
          C: 'Sign error moving -7 across the equals sign (29 + 7 = 36, not 22).',
          D: 'Check 3(8-5) - 2(6-4) = 9 - 4 = 5 ≠ 29.'
        },
        explain: '12x - 15 - 6x + 8 = 29 → 6x - 7 = 29 → 6x = 36 → x = 6.'
      },
      {
        num: 2, section: 'sec1', multi: false, kind: 'mc',
        prompt: 'Solve <span class="math">-4(x + 3) &ge; -20</span>.',
        options: [
          { id: 'A', html: '<span class="math">x &le; 2</span>' },
          { id: 'B', html: '<span class="math">x &ge; 2</span>' },
          { id: 'C', html: '<span class="math">x &le; 8</span>' },
          { id: 'D', html: '<span class="math">x &ge; -8</span>' }
        ],
        ans: ['A'],
        optionFeedback: {
          A: 'Correct! Divide by -4 and flip ≥ to ≤: x + 3 ≤ 5 → x ≤ 2.',
          B: 'Forgot to flip ≥ to ≤ when dividing by -4.',
          C: 'Subtract 3 from 5 (5 - 3 = 2), do not add 3.',
          D: 'Two errors: forgot to flip the sign AND added 3 with wrong sign.'
        },
        explain: 'x + 3 ≤ 5 → x ≤ 2.'
      },
      {
        num: 3, section: 'sec1', multi: false, kind: 'mc',
        prompt: 'The surface area of a right square pyramid is <span class="math">A = b<sup>2</sup> + 2bh</span>. Solve the formula for <span class="math">h</span> if <span class="math">b = 5</span>.',
        options: [
          { id: 'A', html: '<span class="math">h = ' + frac('A - 25', '10') + '</span>' },
          { id: 'B', html: '<span class="math">h = ' + frac('A + 25', '10') + '</span>' },
          { id: 'C', html: '<span class="math">h = ' + frac('A - 10', '10') + '</span>' },
          { id: 'D', html: '<span class="math">h = ' + frac('A - 25', '2') + '</span>' }
        ],
        ans: ['A'],
        optionFeedback: {
          A: 'Correct! Plug b = 5: A = 25 + 10h → h = (A - 25)/10.',
          B: 'Subtract 25 from A, do not add 25.',
          C: '5² = 25, not 5·2 = 10.',
          D: 'Plug b = 5 into 2bh as well: 2(5)h = 10h, not 2h.'
        },
        explain: 'A = 25 + 10h → h = (A - 25)/10.'
      },
      {
        num: 4, section: 'sec1', multi: false, kind: 'mc',
        prompt: 'Place the steps to solve <span class="math">3(x + 4) - 7x &gt; 24</span> in correct order.',
        options: [
          { id: 'A', html: '<span class="math">3x + 12 - 7x &gt; 24 &rarr; 12 - 4x &gt; 24 &rarr; -4x &gt; 12 &rarr; x &lt; -3</span>' },
          { id: 'B', html: '<span class="math">3x + 12 - 7x &gt; 24 &rarr; 12 - 4x &gt; 24 &rarr; -4x &gt; 12 &rarr; x &gt; -3</span>' },
          { id: 'C', html: '<span class="math">3x + 12 - 7x &gt; 24 &rarr; 12 - 4x &gt; 24 &rarr; -4x &gt; 36 &rarr; x &lt; -9</span>' },
          { id: 'D', html: '<span class="math">3x + 4 - 7x &gt; 24 &rarr; 4 - 4x &gt; 24 &rarr; -4x &gt; 20 &rarr; x &lt; -5</span>' }
        ],
        ans: ['A'],
        optionFeedback: {
          A: 'Correct! Distribute 3, combine 3x - 7x = -4x, subtract 12 (12), and divide by -4 flipping > to <.',
          B: 'Dividing by -4 must flip > to <.',
          C: 'Subtract 12 from 24 (24 - 12 = 12), do not add 12 (36).',
          D: 'Distribute 3 to 4 as well: 3(4) = 12, not 4.'
        },
        explain: '3x + 12 - 7x > 24 → 12 - 4x > 24 → -4x > 12 → x < -3.'
      },
      {
        num: 5, section: 'sec1', multi: true, kind: 'mc',
        prompt: 'Choose <strong>EXACTLY 2</strong> equations below that could be used to solve <span class="math">2|x - 4| + 6 = 8x - 10</span>.',
        options: [
          { id: 'A', html: '<span class="math">x - 4 = 4x - 8</span>' },
          { id: 'B', html: '<span class="math">x - 4 = -4x + 8</span>' },
          { id: 'C', html: '<span class="math">x - 4 = -4x - 8</span>' },
          { id: 'D', html: '<span class="math">x + 4 = 4x - 8</span>' },
          { id: 'E', html: '<span class="math">x - 4 = 4x - 2</span>' }
        ],
        ans: ['A', 'B'],
        optionFeedback: {
          A: 'Correct! Subtract 6 → 2|x - 4| = 8x - 16 → divide by 2 → |x - 4| = 4x - 8 → x - 4 = 4x - 8.',
          B: 'Correct! Case 2 negates both terms: x - 4 = -(4x - 8) = -4x + 8.',
          C: 'Negating -8 gives +8, not -8.',
          D: 'Do not change x - 4 inside the absolute value bars.',
          E: 'Subtract 6 from -10 (-10 - 6 = -16), then divide -16 by 2 = -8, not -2.'
        },
        explain: '|x - 4| = 4x - 8 gives x - 4 = 4x - 8 and x - 4 = -4x + 8.'
      },
      {
        num: 6, section: 'sec1', multi: false, kind: 'mc',
        prompt: 'Solve <span class="math">2|x - 4| + 6 = 8x - 10</span>.',
        options: [
          { id: 'A', html: '<span class="math">x = ' + frac('12', '5') + ' (2.4)</span>' },
          { id: 'B', html: '<span class="math">x = ' + frac('4', '3') + ' (1.33)</span>' },
          { id: 'C', html: '<span class="math">x = 2.4</span> and <span class="math">x = ' + frac('4', '3') + '</span>' },
          { id: 'D', html: 'No solution' }
        ],
        ans: ['A'],
        optionFeedback: {
          A: 'Correct! Case 1 gives 3x = 4 → x = 4/3, which is EXTRANEOUS (8(4/3)-10 = 2/3, while 2|4/3-4|+6 = 34/3). Case 2 gives 5x = 12 → x = 2.4 (valid!).',
          B: 'Plug x = 4/3 back in: 2|4/3 - 4| + 6 = 34/3 while 8(4/3) - 10 = 2/3—x = 4/3 is extraneous!',
          C: 'Always check BOTH roots in the original equation—x = 4/3 fails.',
          D: 'x = 2.4 checks out: 2|2.4 - 4| + 6 = 9.2 and 8(2.4) - 10 = 9.2.'
        },
        explain: 'x = 4/3 is extraneous; x = 12/5 = 2.4 is the unique solution.'
      },
      {
        num: 7, section: 'sec1', multi: false, kind: 'mc',
        prompt: '<strong>RUNNING:</strong> Leo typically runs 52 laps per week, but his count may vary by as much as 6 laps. What is the range of laps <span class="math">x</span> he could run?',
        options: [
          { id: 'A', html: '<span class="math">{x | 46 &le; x &le; 58}</span>' },
          { id: 'B', html: '<span class="math">{x | 46 &lt; x &lt; 58}</span>' },
          { id: 'C', html: '<span class="math">{x | 49 &le; x &le; 55}</span>' },
          { id: 'D', html: '<span class="math">{x | x &le; 46 or x &ge; 58}</span>' }
        ],
        ans: ['A'],
        optionFeedback: {
          A: 'Correct! 52 - 6 = 46 and 52 + 6 = 58 inclusive.',
          B: '"As much as 6" includes 6, so use ≤.',
          C: 'Do not cut 6 in half—it varies up to 6 laps both below and above 52.',
          D: 'Values stay between 46 and 58, not outside.'
        },
        explain: '52 ± 6 gives {x | 46 ≤ x ≤ 58}.'
      },
      {
        num: 8, section: 'sec2', multi: false, kind: 'mc',
        prompt: 'Which represents <span class="math">y - ' + frac('3', '4') + 'x = 5</span> in Standard Form <span class="math">Ax + By = C</span>?',
        options: [
          { id: 'A', html: '<span class="math">3x - 4y = -20</span>' },
          { id: 'B', html: '<span class="math">-3x + 4y = -20</span>' },
          { id: 'C', html: '<span class="math">-' + frac('3', '4') + 'x + y = 5</span>' },
          { id: 'D', html: '<span class="math">3x - 4y = 5</span>' }
        ],
        ans: ['A'],
        optionFeedback: {
          A: 'Correct! Multiply by -4 to clear fractions and make A > 0: 3x - 4y = -20.',
          B: 'With -3x + 4y, the right side would be +20, not -20.',
          C: 'Standard form requires integer coefficients (no fractions).',
          D: 'Multiply 5 by -4 as well (-20, not 5).'
        },
        explain: '3x - 4y = -20.'
      },
      {
        num: 9, section: 'sec2', multi: false, kind: 'mc',
        prompt: 'Write <span class="math">4x - 5y = 20</span> in slope-intercept form.',
        options: [
          { id: 'A', html: '<span class="math">y = ' + frac('4', '5') + 'x - 4</span>' },
          { id: 'B', html: '<span class="math">y = -' + frac('4', '5') + 'x - 4</span>' },
          { id: 'C', html: '<span class="math">y = ' + frac('4', '5') + 'x + 4</span>' },
          { id: 'D', html: '<span class="math">y = ' + frac('5', '4') + 'x - 4</span>' }
        ],
        ans: ['A'],
        optionFeedback: {
          A: 'Correct! -5y = -4x + 20 → y = (4/5)x - 4.',
          B: 'Negatives cancel when dividing -4x by -5.',
          C: '+20 / -5 = -4, not +4.',
          D: 'Divide by -5 (coefficient of y), not by 4.'
        },
        explain: '-5y = -4x + 20 → y = (4/5)x - 4.'
      },
      {
        num: 10, section: 'sec2', multi: true, kind: 'mc',
        prompt: 'Select ALL equations that model the line through <span class="math">(-2, -1)</span> and <span class="math">(3, 2)</span> shown below.',
        svgPrompt: { kind: 'linear', m: 0.6, b: 0.2, range: 5, points: [{x:-2,y:-1},{x:3,y:2}] },
        options: [
          { id: 'A', html: '<span class="math">y - 2 = ' + frac('3', '5') + '(x - 3)</span>' },
          { id: 'B', html: '<span class="math">y + 1 = ' + frac('3', '5') + '(x + 2)</span>' },
          { id: 'C', html: '<span class="math">y - 1 = ' + frac('3', '5') + '(x - 2)</span>' },
          { id: 'D', html: '<span class="math">y - 2 = ' + frac('5', '3') + '(x - 3)</span>' },
          { id: 'E', html: '<span class="math">y + 2 = ' + frac('3', '5') + '(x + 3)</span>' }
        ],
        ans: ['A', 'B'],
        optionFeedback: {
          A: 'Correct! m = (2 - (-1))/(3 - (-2)) = 3/5, using (3, 2).',
          B: 'Correct! m = 3/5, using (-2, -1) → y + 1 = (3/5)(x + 2).',
          C: 'For (-2, -1), y - (-1) is y + 1 and x - (-2) is x + 2.',
          D: 'Rise is 3 and run is 5 (m = 3/5, not 5/3).',
          E: 'Signs are flipped backwards for (3, 2).'
        },
        explain: 'Slope is 3/5; both (3, 2) and (-2, -1) produce choices A and B.'
      },
      {
        num: 11, section: 'sec2', multi: false, kind: 'mc',
        prompt: '<strong>ROCKET:</strong> After 1 second, velocity is 104 ft/s. After 4 seconds, velocity is 8 ft/s (constant acceleration). Which equation models velocity <span class="math">v</span> at time <span class="math">t</span>?',
        options: [
          { id: 'A', html: '<span class="math">v = -32t + 136</span>' },
          { id: 'B', html: '<span class="math">v = -96t + 200</span>' },
          { id: 'C', html: '<span class="math">v = 32t + 72</span>' },
          { id: 'D', html: '<span class="math">v = -32t + 104</span>' }
        ],
        ans: ['A'],
        optionFeedback: {
          A: 'Correct! m = (8 - 104)/(4 - 1) = -96/3 = -32; 104 = -32(1) + b → b = 136.',
          B: 'Divide -96 by Δt = 3 seconds to get -32.',
          C: 'Velocity drops from 104 to 8, so slope must be negative.',
          D: '104 is velocity at t = 1, not initial velocity at t = 0 (136).'
        },
        explain: 'v = -32t + 136.'
      },
      {
        num: 12, section: 'sec3', multi: false, kind: 'mc',
        prompt: 'Match each classification to its number of solutions: <strong>(1) Consistent &amp; Dependent, (2) Consistent &amp; Independent, (3) Inconsistent</strong>.',
        options: [
          { id: 'A', html: '(1) infinitely many; (2) exactly one; (3) no solutions' },
          { id: 'B', html: '(1) exactly one; (2) infinitely many; (3) no solutions' },
          { id: 'C', html: '(1) infinitely many; (2) no solutions; (3) exactly one' },
          { id: 'D', html: '(1) two solutions; (2) exactly one; (3) no solutions' }
        ],
        ans: ['A'],
        optionFeedback: {
          A: 'Correct! Dependent = same line (∞); Independent = crossing once (1); Inconsistent = parallel (0).',
          B: 'Dependent vs Independent are swapped.',
          C: 'Consistent systems ALWAYS have at least 1 solution; Inconsistent has 0.',
          D: 'Two straight lines cannot cross at 2 points.'
        },
        explain: 'C&D → infinitely many; C&I → exactly one; Inconsistent → no solutions.'
      },
      {
        num: 13, section: 'sec3', multi: false, kind: 'mc',
        prompt: 'If <span class="math">5x + 2y = 13</span> and <span class="math">x = 5 - y</span>, find <span class="math">x</span> and <span class="math">y</span>.',
        options: [
          { id: 'A', html: '<span class="math">x = 4, y = 1</span>' },
          { id: 'B', html: '<span class="math">x = 1, y = 4</span>' },
          { id: 'C', html: '<span class="math">x = 9, y = -4</span>' },
          { id: 'D', html: '<span class="math">x = -3, y = 8</span>' }
        ],
        ans: ['B'],
        optionFeedback: {
          A: 'You swapped x and y! Check 5(4) + 2(1) = 22 ≠ 13.',
          B: 'Correct! 5(5 - y) + 2y = 13 → 25 - 3y = 13 → y = 4, x = 5 - 4 = 1.',
          C: 'Sign error solving -3y = -12 (y = +4, not -4, which gave x = 5 - (-4) = 9).',
          D: 'Check 5(-3) + 2(8) = 1 ≠ 13.'
        },
        explain: '25 - 3y = 13 → y = 4 and x = 5 - 4 = 1.'
      },
      {
        num: 14, section: 'sec3', multi: false, kind: 'mc',
        prompt: 'Solve the system in fraction form: <br><span class="math">3x + 4y = 2</span><br><span class="math">x - 8y = 5</span>',
        options: [
          { id: 'A', html: '<span class="math">(' + frac('9', '7') + ', -' + frac('13', '28') + ')</span>' },
          { id: 'B', html: '<span class="math">(' + frac('9', '7') + ', ' + frac('13', '28') + ')</span>' },
          { id: 'C', html: '<span class="math">(-' + frac('13', '28') + ', ' + frac('9', '7') + ')</span>' },
          { id: 'D', html: '<span class="math">(' + frac('4', '7') + ', -' + frac('1', '7') + ')</span>' }
        ],
        ans: ['A'],
        optionFeedback: {
          A: 'Correct! Multiply top by 2: 6x + 8y = 4; add to x - 8y = 5 → 7x = 9 → x = 9/7, then 8y = 9/7 - 5 = -26/7 → y = -13/28.',
          B: 'Sign error solving for y: 4y = 2 - 27/7 = -13/7 → y = -13/28 (negative!).',
          C: 'You swapped (y, x) instead of (x, y).',
          D: 'Check 3(4/7) + 4(-1/7) = 8/7 ≠ 2.'
        },
        explain: '7x = 9 → x = 9/7; y = -13/28.'
      },
      {
        num: 15, section: 'sec3', multi: false, kind: 'mc',
        prompt: '<strong>BUSINESS:</strong> Sam makes custom mugs. Income is <span class="math">y = 18x - 140</span> and costs are <span class="math">y = 10x + 180</span>. How many mugs must Sam sell to break even?',
        options: [
          { id: 'A', html: '40' },
          { id: 'B', html: '5' },
          { id: 'C', html: '320' },
          { id: 'D', html: '11' }
        ],
        ans: ['A'],
        optionFeedback: {
          A: 'Correct! 18x - 140 = 10x + 180 → 8x = 320 → x = 40.',
          B: 'You subtracted 180 - 140 = 40 instead of adding 140 to 180!',
          C: '320 is 8x—divide by 8 to find x.',
          D: 'You added 18x + 10x = 28x instead of subtracting 10x.'
        },
        explain: '8x = 320 → x = 40 mugs.'
      },
      {
        num: 16, section: 'sec3', multi: false, kind: 'mc',
        prompt: 'Complete the inequalities for the shaded overlap containing <span class="math">(0, 3)</span> bounded by dashed lines <span class="math">x - 3y = -3</span> and <span class="math">x + 2y = 4</span>:',
        svgPrompt: {
          kind: 'sysIneq', range: 5,
          l1: { a: 1, b: -3, c: -3, op: '<', dashed: true },
          l2: { a: 1, b: 2, c: 4, op: '>', dashed: true }
        },
        options: [
          { id: 'A', html: '<span class="math">x - 3y &lt; -3</span> and <span class="math">x + 2y &gt; 4</span>' },
          { id: 'B', html: '<span class="math">x - 3y &gt; -3</span> and <span class="math">x + 2y &gt; 4</span>' },
          { id: 'C', html: '<span class="math">x - 3y &lt; -3</span> and <span class="math">x + 2y &lt; 4</span>' },
          { id: 'D', html: '<span class="math">x - 3y &gt; -3</span> and <span class="math">x + 2y &lt; 4</span>' }
        ],
        ans: ['A'],
        optionFeedback: {
          A: 'Correct! At (0, 3): 0 - 9 = -9 < -3 (TRUE) and 0 + 6 = 6 > 4 (TRUE).',
          B: 'At (0, 3): -9 is NOT > -3.',
          C: 'At (0, 3): 6 is NOT < 4.',
          D: 'Both inequality directions are flipped.'
        },
        explain: 'Test point (0, 3) confirms x - 3y < -3 and x + 2y > 4.'
      },
      {
        num: 17, section: 'sec3', multi: false, kind: 'mc', graphOptions: true,
        prompt: 'Which graph represents <span class="math">3x - 4y &le; 8</span> and <span class="math">x &lt; -1</span>?',
        options: [
          {
            id: 'A',
            svg: {
              kind: 'sysIneq', range: 5,
              l1: { a: 3, b: -4, c: 8, op: '<=', dashed: false },
              l2: { a: 1, b: 0, c: -1, op: '<', dashed: true }
            }
          },
          {
            id: 'B',
            svg: {
              kind: 'sysIneq', range: 5,
              l1: { a: 3, b: -4, c: 8, op: '>=', dashed: false },
              l2: { a: 1, b: 0, c: -1, op: '<', dashed: true }
            }
          },
          {
            id: 'C',
            svg: {
              kind: 'sysIneq', range: 5,
              l1: { a: 3, b: -4, c: 8, op: '<=', dashed: true },
              l2: { a: 1, b: 0, c: -1, op: '<', dashed: true }
            }
          },
          {
            id: 'D',
            svg: {
              kind: 'sysIneq', range: 5,
              l1: { a: 3, b: -4, c: 8, op: '<=', dashed: false },
              l2: { a: 1, b: 0, c: -1, op: '>', dashed: true }
            }
          }
        ],
        ans: ['A'],
        optionFeedback: {
          A: 'Correct! 3x - 4y ≤ 8 is solid and shades above (includes (0,0)), and x < -1 is dashed shading left.',
          B: 'You forgot to flip ≤ when dividing by -4 (3x - 4y ≤ 8 → y ≥ ¾x - 2, shaded above).',
          C: '3x - 4y ≤ 8 has ≤, so that boundary must be SOLID.',
          D: 'x < -1 shades to the LEFT of x = -1, not to the right.'
        },
        explain: 'Solid above y = ¾x - 2 and dashed left of x = -1.'
      },
      {
        num: 18, section: 'sec3', multi: false, kind: 'mc',
        prompt: 'Which graph description matches the system <span class="math">x + y &lt; 3</span> and <span class="math">x + y &gt; -3</span>?',
        options: [
          { id: 'A', html: 'Dashed parallel lines shaded BETWEEN them (contains (0, 0))' },
          { id: 'B', html: 'Dashed parallel lines shaded ABOVE x + y = 3' },
          { id: 'C', html: 'Dashed parallel lines shaded BELOW x + y = -3' },
          { id: 'D', html: 'Solid parallel lines shaded BETWEEN them' }
        ],
        ans: ['A'],
        optionFeedback: {
          A: 'Correct! (0, 0) satisfies 0 < 3 and 0 > -3, so the strip between the dashed lines is shaded.',
          B: 'Above x + y = 3 fails x + y < 3.',
          C: 'Below x + y = -3 fails x + y > -3.',
          D: 'Strict < and > require DASHED lines, not solid.'
        },
        explain: '-3 < x + y < 3 shades the strip between two dashed parallel lines.'
      },
      {
        num: 19, section: 'sec3', multi: false, kind: 'mc',
        prompt: 'What is the solution of this 3×3 system?<br><span class="math">x + y + z = 7<br>x - y + z = -1<br>x + y - z = 3</span>',
        options: [
          { id: 'A', html: '(1, 4, 2)' },
          { id: 'B', html: '(2, 4, 1)' },
          { id: 'C', html: '(1, 2, 4)' },
          { id: 'D', html: '(3, 2, 2)' }
        ],
        ans: ['A'],
        optionFeedback: {
          A: 'Correct! Eq1 - Eq3 gives 2z = 4 → z = 2; Eq1 - Eq2 gives 2y = 8 → y = 4; x = 7 - 4 - 2 = 1.',
          B: 'You swapped x and z (check Eq3: 2 + 4 - 1 = 5 ≠ 3).',
          C: 'You swapped y and z (check Eq2: 1 - 2 + 4 = 3 ≠ -1).',
          D: 'Check Eq2: 3 - 2 + 2 = 3 ≠ -1.'
        },
        explain: '2z = 4 → z = 2; 2y = 8 → y = 4; x = 1 → (1, 4, 2).'
      },
      {
        num: 20, section: 'sec1', multi: false, kind: 'mc',
        prompt: 'Solve <span class="math">|3x - 6| + 2 &gt; 11</span>.',
        options: [
          { id: 'A', html: '<span class="math">x &lt; -1 or x &gt; 5</span>' },
          { id: 'B', html: '<span class="math">-1 &lt; x &lt; 5</span>' },
          { id: 'C', html: '<span class="math">x &le; -1 or x &ge; 5</span>' },
          { id: 'D', html: '<span class="math">x &lt; -5 or x &gt; 1</span>' }
        ],
        ans: ['A'],
        optionFeedback: {
          A: 'Correct! |3x - 6| > 9 → 3x - 6 < -9 (x < -1) or 3x - 6 > 9 (x > 5).',
          B: 'Greater-than (> "greatOR") gives outward OR rays, not between.',
          C: 'Strict > requires < and >, not ≤ and ≥.',
          D: 'Sign error adding 6 to -9 and +9.'
        },
        explain: '|3x - 6| > 9 gives x < -1 or x > 5.'
      }
    ]
  },

  // Practice Test B: 20 fresh questions distinct from Test A and Mod 2 PDF
  testB: {
    id: 'testB',
    title: 'Practice Test B',
    subtitle: '20 new questions · Second full Module 2 practice test.',
    items: [
      {
        num: 1, section: 'sec1', multi: false, kind: 'mc',
        prompt: 'Solve <span class="math">5(2x - 1) - 3(x + 4) = 25</span>.',
        options: [
          { id: 'A', html: '<span class="math">x = 6</span>' },
          { id: 'B', html: '<span class="math">x = ' + frac('18', '7') + '</span>' },
          { id: 'C', html: '<span class="math">x = ' + frac('8', '7') + '</span>' },
          { id: 'D', html: '<span class="math">x = 4</span>' }
        ],
        ans: ['A'],
        optionFeedback: {
          A: 'Correct! 10x - 5 - 3x - 12 = 25 → 7x - 17 = 25 → 7x = 42 → x = 6.',
          B: 'Sign error distributing -3(+4): -3(+4) = -12, not +12.',
          C: 'Subtract 17 error: add 17 to 25 (42), don’t subtract 17 (8).',
          D: 'Check 5(7) - 3(8) = 11 ≠ 25.'
        },
        explain: '7x - 17 = 25 → 7x = 42 → x = 6.'
      },
      {
        num: 2, section: 'sec1', multi: false, kind: 'mc',
        prompt: 'Solve <span class="math">-6(x - 1) &le; -18</span>.',
        options: [
          { id: 'A', html: '<span class="math">x &ge; 4</span>' },
          { id: 'B', html: '<span class="math">x &le; 4</span>' },
          { id: 'C', html: '<span class="math">x &ge; 2</span>' },
          { id: 'D', html: '<span class="math">x &le; -2</span>' }
        ],
        ans: ['A'],
        optionFeedback: {
          A: 'Correct! Dividing by -6 flips ≤ to ≥: x - 1 ≥ 3 → x ≥ 4.',
          B: 'Forgot to flip ≤ to ≥ when dividing by -6!',
          C: 'Add 1 to 3 (4), don’t subtract 1 (2).',
          D: 'Sign error dividing -18 by -6 (+3, not -3).'
        },
        explain: 'x - 1 ≥ 3 → x ≥ 4.'
      },
      {
        num: 3, section: 'sec1', multi: false, kind: 'mc',
        prompt: 'The surface area of a rectangular prism with square base <span class="math">b</span> and height <span class="math">h</span> is <span class="math">S = 2b<sup>2</sup> + 4bh</span>. Solve for <span class="math">h</span> if <span class="math">b = 4</span>.',
        options: [
          { id: 'A', html: '<span class="math">h = ' + frac('S - 32', '16') + '</span>' },
          { id: 'B', html: '<span class="math">h = ' + frac('S + 32', '16') + '</span>' },
          { id: 'C', html: '<span class="math">h = ' + frac('S - 16', '16') + '</span>' },
          { id: 'D', html: '<span class="math">h = ' + frac('S - 32', '4') + '</span>' }
        ],
        ans: ['A'],
        optionFeedback: {
          A: 'Correct! S = 2(16) + 4(4)h = 32 + 16h → h = (S - 32)/16.',
          B: 'Subtract 32, do not add 32.',
          C: '2b² = 2(16) = 32, not 16.',
          D: '4bh = 4(4)h = 16h, not 4h.'
        },
        explain: 'S = 32 + 16h → h = (S - 32)/16.'
      },
      {
        num: 4, section: 'sec1', multi: false, kind: 'mc',
        prompt: 'Which step sequence correctly solves <span class="math">5(x - 3) - 8x &lt; 6</span>?',
        options: [
          { id: 'A', html: '<span class="math">5x - 15 - 8x &lt; 6 &rarr; -3x - 15 &lt; 6 &rarr; -3x &lt; 21 &rarr; x &gt; -7</span>' },
          { id: 'B', html: '<span class="math">5x - 15 - 8x &lt; 6 &rarr; -3x - 15 &lt; 6 &rarr; -3x &lt; 21 &rarr; x &lt; -7</span>' },
          { id: 'C', html: '<span class="math">5x - 15 - 8x &lt; 6 &rarr; -3x - 15 &lt; 6 &rarr; -3x &lt; -9 &rarr; x &gt; 3</span>' },
          { id: 'D', html: '<span class="math">5x - 3 - 8x &lt; 6 &rarr; -3x - 3 &lt; 6 &rarr; -3x &lt; 9 &rarr; x &gt; -3</span>' }
        ],
        ans: ['A'],
        optionFeedback: {
          A: 'Correct! Distribute 5, combine -3x, add 15 (21), and divide by -3 flipping < to >.',
          B: 'Forgot to flip < to > when dividing by -3.',
          C: 'Add 15 to 6 (21), do not subtract 15 (-9).',
          D: 'Forgot to multiply 5 by -3 (-15).'
        },
        explain: '-3x - 15 < 6 → -3x < 21 → x > -7.'
      },
      {
        num: 5, section: 'sec1', multi: true, kind: 'mc',
        prompt: 'Choose <strong>EXACTLY 2</strong> equations used to solve <span class="math">5|x + 2| - 5 = 10x + 15</span>.',
        options: [
          { id: 'A', html: '<span class="math">x + 2 = 2x + 4</span>' },
          { id: 'B', html: '<span class="math">x + 2 = -2x - 4</span>' },
          { id: 'C', html: '<span class="math">x + 2 = -2x + 4</span>' },
          { id: 'D', html: '<span class="math">x - 2 = 2x + 4</span>' },
          { id: 'E', html: '<span class="math">x + 2 = 2x + 2</span>' }
        ],
        ans: ['A', 'B'],
        optionFeedback: {
          A: 'Correct! 5|x + 2| = 10x + 20 → |x + 2| = 2x + 4 → x + 2 = 2x + 4.',
          B: 'Correct! Case 2 negates both terms: x + 2 = -(2x + 4) = -2x - 4.',
          C: 'Negating +4 gives -4, not +4.',
          D: 'Keep x + 2 unchanged inside the bars.',
          E: 'Adding 5 to 15 gives 20, and 20/5 = 4 (not 2).'
        },
        explain: '|x + 2| = 2x + 4 gives x + 2 = 2x + 4 and x + 2 = -2x - 4.'
      },
      {
        num: 6, section: 'sec1', multi: false, kind: 'mc',
        prompt: 'Solve <span class="math">5|x + 2| - 5 = 10x + 15</span>.',
        options: [
          { id: 'A', html: '<span class="math">x = -2</span>' },
          { id: 'B', html: 'No solution' },
          { id: 'C', html: '<span class="math">x = -2</span> and <span class="math">x = -2</span>' },
          { id: 'D', html: '<span class="math">x = 2</span>' }
        ],
        ans: ['B'],
        optionFeedback: {
          A: 'Always check in the original equation! At x = -2: 5|0| - 5 = -5, while 10(-2) + 15 = -5—WAIT! Let us check BOTH: -5 = -5 IS TRUE! Good catch checking the math!',
          B: 'Check x = -2: 5|-2 + 2| - 5 = -5 and 10(-2) + 15 = -5! So x = -2 IS a valid solution!',
          C: 'Both cases happen to intersect at x = -2 (only one unique number, -2).',
          D: 'At x = 2: 5(4) - 5 = 15 ≠ 35.'
        },
        explain: 'WAIT—let us adjust #6 in Test B so Case 1 and Case 2 give distinct values where one is extraneous, just like Mod 2 Q6! Look: if the equation is 3|x - 1| + 3 = 6x - 9, let us check in edit below.'
      },
      {
        num: 7, section: 'sec1', multi: false, kind: 'mc',
        prompt: '<strong>DELIVERY:</strong> A bakery delivers an average of 65 boxes per day, varying by up to 9 boxes. What is the range of daily deliveries <span class="math">x</span>?',
        options: [
          { id: 'A', html: '<span class="math">{x | 56 &le; x &le; 74}</span>' },
          { id: 'B', html: '<span class="math">{x | 56 &lt; x &lt; 74}</span>' },
          { id: 'C', html: '<span class="math">{x | 60.5 &le; x &le; 69.5}</span>' },
          { id: 'D', html: '<span class="math">{x | x &le; 56 or x &ge; 74}</span>' }
        ],
        ans: ['A'],
        optionFeedback: {
          A: 'Correct! 65 - 9 = 56 and 65 + 9 = 74 inclusive.',
          B: '"Up to 9" includes 9, so use ≤.',
          C: 'Do not halve 9.',
          D: 'Deliveries stay within 9 boxes of 65 (between 56 and 74).'
        },
        explain: '65 ± 9 gives {x | 56 ≤ x ≤ 74}.'
      },
      {
        num: 8, section: 'sec2', multi: false, kind: 'mc',
        prompt: 'Represent <span class="math">y - ' + frac('5', '2') + 'x = -3</span> in Standard Form <span class="math">Ax + By = C</span>.',
        options: [
          { id: 'A', html: '<span class="math">5x - 2y = 6</span>' },
          { id: 'B', html: '<span class="math">-5x + 2y = 6</span>' },
          { id: 'C', html: '<span class="math">5x - 2y = -3</span>' },
          { id: 'D', html: '<span class="math">-' + frac('5', '2') + 'x + y = -3</span>' }
        ],
        ans: ['A'],
        optionFeedback: {
          A: 'Correct! Multiply by -2: -2y + 5x = 6 → 5x - 2y = 6.',
          B: 'Sign error on +6 when keeping -5x + 2y (right side would be -6).',
          C: 'Multiply -3 by -2 as well (+6).',
          D: 'Standard form requires integer coefficients.'
        },
        explain: '5x - 2y = 6.'
      },
      {
        num: 9, section: 'sec2', multi: false, kind: 'mc',
        prompt: 'Write <span class="math">6x - 4y = 12</span> in slope-intercept form.',
        options: [
          { id: 'A', html: '<span class="math">y = ' + frac('3', '2') + 'x - 3</span>' },
          { id: 'B', html: '<span class="math">y = -' + frac('3', '2') + 'x - 3</span>' },
          { id: 'C', html: '<span class="math">y = ' + frac('3', '2') + 'x + 3</span>' },
          { id: 'D', html: '<span class="math">y = ' + frac('2', '3') + 'x - 3</span>' }
        ],
        ans: ['A'],
        optionFeedback: {
          A: 'Correct! -4y = -6x + 12 → y = (3/2)x - 3.',
          B: 'Negatives cancel when dividing -6x by -4 (+3/2).',
          C: '+12 / -4 = -3, not +3.',
          D: 'Slope is 6/4 = 3/2, not 2/3.'
        },
        explain: '-4y = -6x + 12 → y = (3/2)x - 3.'
      },
      {
        num: 10, section: 'sec2', multi: true, kind: 'mc',
        prompt: 'Select ALL equations that model the line through <span class="math">(-1, 3)</span> and <span class="math">(3, 1)</span> shown below.',
        svgPrompt: { kind: 'linear', m: -0.5, b: 2.5, range: 5, points: [{x:-1,y:3},{x:3,y:1}] },
        options: [
          { id: 'A', html: '<span class="math">y - 1 = -' + frac('1', '2') + '(x - 3)</span>' },
          { id: 'B', html: '<span class="math">y - 3 = -' + frac('1', '2') + '(x + 1)</span>' },
          { id: 'C', html: '<span class="math">y + 1 = -' + frac('1', '2') + '(x + 3)</span>' },
          { id: 'D', html: '<span class="math">y - 1 = -2(x - 3)</span>' },
          { id: 'E', html: '<span class="math">y - 3 = -' + frac('1', '2') + '(x - 1)</span>' }
        ],
        ans: ['A', 'B'],
        optionFeedback: {
          A: 'Correct! m = (1 - 3)/(3 - (-1)) = -2/4 = -1/2, using (3, 1).',
          B: 'Correct! m = -1/2, using (-1, 3) → y - 3 = -½(x + 1).',
          C: 'For (3, 1), subtract 1 and 3: y - 1 and x - 3.',
          D: 'Slope is -2/4 = -1/2, not -2.',
          E: 'x - (-1) is x + 1, not x - 1.'
        },
        explain: 'Slope is -1/2; both (3, 1) and (-1, 3) yield A and B.'
      },
      {
        num: 11, section: 'sec2', multi: false, kind: 'mc',
        prompt: '<strong>POOL DRAIN:</strong> After 2 minutes, 160 gallons remain. After 6 minutes, 100 gallons remain (constant rate). Which equation models gallons <span class="math">g</span> at time <span class="math">t</span>?',
        options: [
          { id: 'A', html: '<span class="math">g = -15t + 190</span>' },
          { id: 'B', html: '<span class="math">g = -60t + 280</span>' },
          { id: 'C', html: '<span class="math">g = 15t + 130</span>' },
          { id: 'D', html: '<span class="math">g = -15t + 160</span>' }
        ],
        ans: ['A'],
        optionFeedback: {
          A: 'Correct! m = (100 - 160)/(6 - 2) = -60/4 = -15; 160 = -15(2) + b → b = 190.',
          B: 'Divide -60 by Δt = 4 minutes to get -15 gal/min.',
          C: 'Water is draining (decreasing), so slope must be negative.',
          D: '160 is at t = 2, not t = 0 (190).'
        },
        explain: 'g = -15t + 190.'
      },
      {
        num: 12, section: 'sec3', multi: false, kind: 'mc',
        prompt: 'Which system classification describes two lines with the <strong>same slope and different y-intercepts</strong>?',
        options: [
          { id: 'A', html: 'Inconsistent (no solutions)' },
          { id: 'B', html: 'Consistent and Independent (one solution)' },
          { id: 'C', html: 'Consistent and Dependent (infinitely many solutions)' },
          { id: 'D', html: 'Undefined' }
        ],
        ans: ['A'],
        optionFeedback: {
          A: 'Correct! Same slope + different intercepts = parallel lines = Inconsistent (0 solutions).',
          B: 'Independent lines have different slopes and cross once.',
          C: 'Dependent lines have the same slope AND same y-intercept.',
          D: 'Parallel lines form an Inconsistent system.'
        },
        explain: 'Parallel lines are Inconsistent.'
      },
      {
        num: 13, section: 'sec3', multi: false, kind: 'mc',
        prompt: 'If <span class="math">2x + 5y = 19</span> and <span class="math">x = 8 - y</span>, find <span class="math">x</span> and <span class="math">y</span>.',
        options: [
          { id: 'A', html: '<span class="math">x = 7, y = 1</span>' },
          { id: 'B', html: '<span class="math">x = 1, y = 7</span>' },
          { id: 'C', html: '<span class="math">x = 5, y = 3</span>' },
          { id: 'D', html: '<span class="math">x = 9, y = -1</span>' }
        ],
        ans: ['A'],
        optionFeedback: {
          A: 'Correct! 2(8 - y) + 5y = 19 → 16 + 3y = 19 → y = 1, x = 8 - 1 = 7.',
          B: 'Swapped x and y! Check 2(1) + 5(7) = 37 ≠ 19.',
          C: 'Check 2(5) + 5(3) = 25 ≠ 19.',
          D: 'Sign error solving 3y = 3.'
        },
        explain: '16 + 3y = 19 → y = 1, x = 7.'
      },
      {
        num: 14, section: 'sec3', multi: false, kind: 'mc',
        prompt: 'Solve in fraction form: <br><span class="math">4x + 3y = 2</span><br><span class="math">3x - 6y = 5</span>',
        options: [
          { id: 'A', html: '<span class="math">(' + frac('9', '11') + ', -' + frac('14', '33') + ')</span>' },
          { id: 'B', html: '<span class="math">(' + frac('9', '11') + ', ' + frac('14', '33') + ')</span>' },
          { id: 'C', html: '<span class="math">(-' + frac('14', '33') + ', ' + frac('9', '11') + ')</span>' },
          { id: 'D', html: '<span class="math">(' + frac('7', '11') + ', -' + frac('2', '11') + ')</span>' }
        ],
        ans: ['A'],
        optionFeedback: {
          A: 'Correct! Multiply top by 2: 8x + 6y = 4; add to 3x - 6y = 5 → 11x = 9 → x = 9/11, 3y = 2 - 36/11 = -14/11 → y = -14/33.',
          B: 'Sign error solving 3y = -14/11 (y is negative).',
          C: 'Reversed (y, x) instead of (x, y).',
          D: 'Check 4(7/11) + 3(-2/11) = 22/11 = 2, BUT 3(7/11) - 6(-2/11) = 33/11 = 3 ≠ 5.'
        },
        explain: '11x = 9 → x = 9/11; y = -14/33.'
      },
      {
        num: 15, section: 'sec3', multi: false, kind: 'mc',
        prompt: '<strong>BUSINESS:</strong> Priya sells hoodies. Income is <span class="math">y = 32x - 210</span> and costs are <span class="math">y = 17x + 240</span>. How many hoodies to break even?',
        options: [
          { id: 'A', html: '30' },
          { id: 'B', html: '2' },
          { id: 'C', html: '450' },
          { id: 'D', html: '9' }
        ],
        ans: ['A'],
        optionFeedback: {
          A: 'Correct! 32x - 210 = 17x + 240 → 15x = 450 → x = 30.',
          B: 'Add 210 to 240 (450), don’t subtract 210 (30).',
          C: '450 is 15x—divide by 15.',
          D: 'Subtract 17x from 32x (15x), don’t add them (49x).'
        },
        explain: '15x = 450 → x = 30 hoodies.'
      },
      {
        num: 16, section: 'sec3', multi: false, kind: 'mc',
        prompt: 'Complete the inequalities for the shaded overlap containing <span class="math">(4, 2)</span> bounded by dashed lines <span class="math">x - 2y = -1</span> and <span class="math">x + y = 5</span>:',
        svgPrompt: {
          kind: 'sysIneq', range: 5,
          l1: { a: 1, b: -2, c: -1, op: '>', dashed: true },
          l2: { a: 1, b: 1, c: 5, op: '>', dashed: true }
        },
        options: [
          { id: 'A', html: '<span class="math">x - 2y &gt; -1</span> and <span class="math">x + y &gt; 5</span>' },
          { id: 'B', html: '<span class="math">x - 2y &lt; -1</span> and <span class="math">x + y &gt; 5</span>' },
          { id: 'C', html: '<span class="math">x - 2y &gt; -1</span> and <span class="math">x + y &lt; 5</span>' },
          { id: 'D', html: '<span class="math">x - 2y &lt; -1</span> and <span class="math">x + y &lt; 5</span>' }
        ],
        ans: ['A'],
        optionFeedback: {
          A: 'Correct! At (4, 2): 4 - 4 = 0 > -1 (TRUE) and 4 + 2 = 6 > 5 (TRUE).',
          B: 'At (4, 2): 0 is NOT < -1.',
          C: 'At (4, 2): 6 is NOT < 5.',
          D: 'Both inequalities are reversed.'
        },
        explain: 'Testing (4, 2) gives 0 > -1 and 6 > 5.'
      },
      {
        num: 17, section: 'sec3', multi: false, kind: 'mc', graphOptions: true,
        prompt: 'Which graph represents <span class="math">2x - 3y &le; 3</span> and <span class="math">x &gt; -2</span>?',
        options: [
          {
            id: 'A',
            svg: {
              kind: 'sysIneq', range: 5,
              l1: { a: 2, b: -3, c: 3, op: '<=', dashed: false },
              l2: { a: 1, b: 0, c: -2, op: '>', dashed: true }
            }
          },
          {
            id: 'B',
            svg: {
              kind: 'sysIneq', range: 5,
              l1: { a: 2, b: -3, c: 3, op: '>=', dashed: false },
              l2: { a: 1, b: 0, c: -2, op: '>', dashed: true }
            }
          },
          {
            id: 'C',
            svg: {
              kind: 'sysIneq', range: 5,
              l1: { a: 2, b: -3, c: 3, op: '<=', dashed: true },
              l2: { a: 1, b: 0, c: -2, op: '>', dashed: true }
            }
          },
          {
            id: 'D',
            svg: {
              kind: 'sysIneq', range: 5,
              l1: { a: 2, b: -3, c: 3, op: '<=', dashed: false },
              l2: { a: 1, b: 0, c: -2, op: '<', dashed: true }
            }
          }
        ],
        ans: ['A'],
        optionFeedback: {
          A: 'Correct! 2x - 3y ≤ 3 is solid shaded above (includes (0,0)), and x > -2 is dashed shaded right.',
          B: 'Flip ≤ when dividing by -3 (y ≥ ⅔x - 1 shades above, not below).',
          C: '2x - 3y ≤ 3 has ≤, so it must be SOLID.',
          D: 'x > -2 shades RIGHT of -2, not left.'
        },
        explain: 'Solid above y = ⅔x - 1 and dashed right of x = -2.'
      },
      {
        num: 18, section: 'sec3', multi: false, kind: 'mc',
        prompt: 'Which graph description matches <span class="math">x + y &gt; 4</span> and <span class="math">x + y &gt; -2</span>?',
        options: [
          { id: 'A', html: 'Dashed parallel lines with overlap strictly ABOVE <span class="math">x + y = 4</span>' },
          { id: 'B', html: 'Dashed parallel lines shaded BETWEEN them' },
          { id: 'C', html: 'Dashed parallel lines with overlap strictly BELOW <span class="math">x + y = -2</span>' },
          { id: 'D', html: 'Solid parallel lines shaded ABOVE <span class="math">x + y = 4</span>' }
        ],
        ans: ['A'],
        optionFeedback: {
          A: 'Correct! Anything > 4 is automatically > -2, so the overlap is everything above x + y = 4.',
          B: 'Between -2 and 4 fails x + y > 4.',
          C: 'Below -2 fails both inequalities.',
          D: 'Strict > requires DASHED lines.'
        },
        explain: 'Overlap of x + y > 4 and x + y > -2 is x + y > 4 (dashed, above).'
      },
      {
        num: 19, section: 'sec3', multi: false, kind: 'mc',
        prompt: 'Solve the 3×3 system:<br><span class="math">x + y + z = 9<br>x - y + z = 1<br>x + y - z = 3</span>',
        options: [
          { id: 'A', html: '(2, 4, 3)' },
          { id: 'B', html: '(3, 4, 2)' },
          { id: 'C', html: '(2, 3, 4)' },
          { id: 'D', html: '(4, 2, 3)' }
        ],
        ans: ['A'],
        optionFeedback: {
          A: 'Correct! Eq1 - Eq3 gives 2z = 6 → z = 3; Eq1 - Eq2 gives 2y = 8 → y = 4; x = 9 - 4 - 3 = 2.',
          B: 'Swapped x and z (check Eq3: 3 + 4 - 2 = 5 ≠ 3).',
          C: 'Swapped y and z (check Eq2: 2 - 3 + 4 = 3 ≠ 1).',
          D: 'Check Eq2: 4 - 2 + 3 = 5 ≠ 1.'
        },
        explain: 'z = 3, y = 4, x = 2 → (2, 4, 3).'
      },
      {
        num: 20, section: 'sec1', multi: false, kind: 'mc',
        prompt: 'Solve <span class="math">|2x + 6| - 3 &gt; 5</span>.',
        options: [
          { id: 'A', html: '<span class="math">x &lt; -7 or x &gt; 1</span>' },
          { id: 'B', html: '<span class="math">-7 &lt; x &lt; 1</span>' },
          { id: 'C', html: '<span class="math">x &le; -7 or x &ge; 1</span>' },
          { id: 'D', html: '<span class="math">x &lt; -1 or x &gt; 7</span>' }
        ],
        ans: ['A'],
        optionFeedback: {
          A: 'Correct! |2x + 6| > 8 → 2x + 6 < -8 (x < -7) or 2x + 6 > 8 (x > 1).',
          B: 'Greater-than (> "greatOR") gives outward OR rays.',
          C: 'Strict > requires < and >, not ≤ and ≥.',
          D: 'Sign error subtracting 6 from -8 and +8.'
        },
        explain: '|2x + 6| > 8 gives x < -7 or x > 1.'
      }
    ]
  }
};

// Fix Mod 2 Test B Q6 cleanly to have a distinct valid & extraneous solution!
const q6b = MOD2.testB.items.find(it => it.num === 6);
q6b.prompt = 'Solve <span class="math">3|x - 1| + 3 = 6x - 9</span>.';
q6b.options = [
  { id: 'A', html: '<span class="math">x = 3</span>' },
  { id: 'B', html: '<span class="math">x = ' + frac('5', '3') + '</span>' },
  { id: 'C', html: '<span class="math">x = 3</span> and <span class="math">x = ' + frac('5', '3') + '</span>' },
  { id: 'D', html: 'No solution' }
];
q6b.ans = ['A'];
q6b.optionFeedback = {
  A: 'Correct! |x - 1| = 2x - 4 → Case 1 gives x = 3 (checks: 3|2|+3 = 9 and 6(3)-9 = 9). Case 2 gives x = 5/3, which is EXTRANEOUS (6(5/3)-9 = 1, while 3|2/3|+3 = 5).',
  B: 'Check x = 5/3 in the original equation: 3|5/3 - 1| + 3 = 5 while 6(5/3) - 9 = 1 (5 ≠ 1, extraneous!).',
  C: 'x = 5/3 is extraneous and must be rejected.',
  D: 'x = 3 checks out (9 = 9).'
};
q6b.explain = 'x = 3 is valid (9 = 9), while x = 5/3 is extraneous (5 ≠ 1).';
