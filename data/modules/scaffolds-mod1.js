// Algebra 1 Scaffolded Questions (Level 2 Medium Bridge & Level 1 Easy Foundation)
// Paired 1-to-1 with Module 1 Diagnostic Questions q1..q15

export const MOD1_SCAFFOLDS = {
  q1: {
    medium: {
      level: 2,
      label: 'Bridge',
      skill: 'Linear vs. Nonlinear Equations',
      prompt: 'Which equation represents a <strong>linear</strong> function (straight line with constant slope)?',
      options: [
        { id: 'A', html: '<span class="math">y = -3x + 7</span>' },
        { id: 'B', html: '<span class="math">y = x<sup>2</sup> - 4</span>' },
        { id: 'C', html: '<span class="math">y = <span class="frac"><span>6</span><span>x</span></span></span>' },
        { id: 'D', html: '<span class="math">y = |x| + 2</span>' }
      ],
      ans: ['A'],
      optionFeedback: {
        A: 'Correct! y = -3x + 7 is in slope-intercept form y = mx + b with x to the 1st power.',
        B: 'x² gives a U-shaped parabola, not a straight line (exponent on x is 2).',
        C: 'Dividing by x creates a curved hyperbola (rational function), not a line.',
        D: '|x| creates a sharp V-shape with two different slopes, which is nonlinear.'
      },
      explain: 'Linear functions can always be written in the form y = mx + b where x has exponent 1 and is never in a denominator or absolute value.'
    },
    easy: {
      level: 1,
      label: 'Foundation',
      skill: 'Constant Rate of Change in Tables',
      prompt: 'A table has points <span class="math">(0, 3), (1, 7), (2, 11), (3, 15)</span>. As <span class="math">x</span> increases by 1, what happens to <span class="math">y</span>?',
      options: [
        { id: 'A', html: '<span class="math">y</span> increases by a constant <span class="math">+4</span>, so the pattern is linear.' },
        { id: 'B', html: '<span class="math">y</span> increases by different amounts each time, so it is nonlinear.' },
        { id: 'C', html: '<span class="math">y</span> decreases by <span class="math">-4</span> each step.' },
        { id: 'D', html: '<span class="math">y</span> multiplies by <span class="math">4</span> each step.' }
      ],
      ans: ['A'],
      optionFeedback: {
        A: 'Correct! 7 - 3 = 4, 11 - 7 = 4, and 15 - 11 = 4 — a constant +4 change means linear.',
        B: 'Check the differences: 7 - 3 = 4, 11 - 7 = 4, 15 - 11 = 4. They are all equal.',
        C: 'The y-values go up from 3 to 7 to 11 to 15, so the change is positive, not negative.',
        D: '3 × 4 = 12 (not 7), so it is adding 4 rather than multiplying by 4.'
      },
      explain: 'Subtract consecutive y-values when x goes up by 1: 7 - 3 = 4, 11 - 7 = 4, 15 - 11 = 4. Constant differences define a linear function.'
    }
  },

  q2: {
    medium: {
      level: 2,
      label: 'Bridge',
      skill: 'Finding an x-Intercept Algebraically',
      prompt: 'Find the <strong>x-intercept</strong> of the linear equation <span class="math">2x + 5y = 20</span>.',
      options: [
        { id: 'A', html: '<span class="math">(0, 4)</span>' },
        { id: 'B', html: '<span class="math">(10, 0)</span>' },
        { id: 'C', html: '<span class="math">(4, 0)</span>' },
        { id: 'D', html: '<span class="math">(0, 10)</span>' }
      ],
      ans: ['B'],
      optionFeedback: {
        A: '(0, 4) is the y-intercept (found by setting x = 0 instead of y = 0).',
        B: 'Correct! Setting y = 0 gives 2x = 20, so x = 10 -> (10, 0).',
        C: '20 ÷ 5 = 4 is the y-value when x = 0, not the x-intercept.',
        D: 'You found x = 10 correctly, but wrote it in the y-slot instead of (x, y) = (10, 0).'
      },
      explain: 'To find the x-intercept, substitute y = 0: 2x + 5(0) = 20 gives 2x = 20, so x = 10 -> (10, 0).'
    },
    easy: {
      level: 1,
      label: 'Foundation',
      skill: 'Meaning of an x-Intercept',
      prompt: 'Which coordinate is ALWAYS equal to <span class="math">0</span> at any <strong>x-intercept</strong> on a graph?',
      options: [
        { id: 'A', html: 'The <span class="math">x</span>-coordinate is <span class="math">0</span>' },
        { id: 'B', html: 'The <span class="math">y</span>-coordinate is <span class="math">0</span>' },
        { id: 'C', html: 'Both <span class="math">x</span> and <span class="math">y</span> are <span class="math">1</span>' },
        { id: 'D', html: 'Neither coordinate can be <span class="math">0</span>' }
      ],
      ans: ['B'],
      optionFeedback: {
        A: 'When x = 0, the point lies on the y-axis (that is the y-intercept).',
        B: 'Correct! Every point on the horizontal x-axis has height y = 0.',
        C: '(1, 1) does not lie on either axis.',
        D: 'Intercepts lie directly on an axis, so one coordinate is always 0.'
      },
      explain: 'An x-intercept is where a graph crosses the horizontal x-axis, and every point on the x-axis has y = 0.'
    }
  },

  q3: {
    medium: {
      level: 2,
      label: 'Bridge',
      skill: 'Range of a Downward Parabola',
      prompt: 'A parabola opens <strong>downward</strong> and has its highest point (vertex) at <span class="math">(2, 6)</span>. What is its <strong>Range</strong>?',
      options: [
        { id: 'A', html: '<span class="math">y &ge; 6</span>' },
        { id: 'B', html: '<span class="math">y &le; 6</span>' },
        { id: 'C', html: '<span class="math">x &le; 2</span>' },
        { id: 'D', html: 'All real numbers' }
      ],
      ans: ['B'],
      optionFeedback: {
        A: 'y ≥ 6 describes an upward-opening parabola whose lowest y-value is 6.',
        B: 'Correct! Since (2, 6) is the highest point, all y-values are at or below 6 (y ≤ 6).',
        C: 'Range measures y-values (vertical height), not x-values.',
        D: 'A parabola has a maximum or minimum y-value, so its range is bounded (not all real numbers).'
      },
      explain: 'When a parabola opens downward, the vertex y-value (k = 6) is the maximum height, so Range is y ≤ 6.'
    },
    easy: {
      level: 1,
      label: 'Foundation',
      skill: 'Domain (x) vs. Range (y)',
      prompt: 'When reading a graph, which set of values represents the <strong>Range</strong>?',
      options: [
        { id: 'A', html: 'All valid input <span class="math">x</span>-values (left to right)' },
        { id: 'B', html: 'All valid output <span class="math">y</span>-values (bottom to top)' },
        { id: 'C', html: 'Only the slope of the line' },
        { id: 'D', html: 'Only positive whole numbers' }
      ],
      ans: ['B'],
      optionFeedback: {
        A: 'All input x-values (left to right) represent the Domain, not the Range.',
        B: 'Correct! Domain is x (left-to-right), and Range is y (bottom-to-top).',
        C: 'Slope measures steepness, whereas Range is the set of y-outputs.',
        D: 'Range can include negative numbers, fractions, and decimals depending on the graph.'
      },
      explain: 'Remember: Domain = x (inputs, left to right) and Range = y (outputs, bottom to top).'
    }
  },

  q4: {
    medium: {
      level: 2,
      label: 'Bridge',
      skill: 'Discrete vs. Continuous Contexts',
      prompt: 'Which real-world relationship is best modeled by a <strong>discrete</strong> graph (separate dots, not connected)?',
      options: [
        { id: 'A', html: 'Number of movie tickets bought vs. total cost' },
        { id: 'B', html: 'Height of a growing sunflower over 30 days' },
        { id: 'C', html: 'Water temperature cooling over 10 minutes' },
        { id: 'D', html: 'Distance driven by a car over 2 hours' }
      ],
      ans: ['A'],
      optionFeedback: {
        A: 'Correct! You can only buy whole numbers of tickets (0, 1, 2, 3...), not 2.4 tickets.',
        B: 'Height changes smoothly at every instant in time, so it is continuous.',
        C: 'Temperature changes smoothly without skipping fractional values, so it is continuous.',
        D: 'Time and distance both flow smoothly without gaps, making a continuous graph.'
      },
      explain: 'Discrete situations involve countable whole items (tickets, quizzes, people) where fractional inputs do not make sense.'
    },
    easy: {
      level: 1,
      label: 'Foundation',
      skill: 'Visualizing Discrete vs. Continuous Graphs',
      prompt: 'How can you tell visually that a graph is <strong>discrete</strong>?',
      options: [
        { id: 'A', html: 'It is made of isolated, unconnected dots.' },
        { id: 'B', html: 'It is a single unbroken line or curve with arrows.' },
        { id: 'C', html: 'It goes downhill from left to right.' },
        { id: 'D', html: 'It passes through the origin <span class="math">(0, 0)</span>.' }
      ],
      ans: ['A'],
      optionFeedback: {
        A: 'Correct! Separate, unconnected points mean only specific isolated values exist (discrete).',
        B: 'An unbroken line or smooth curve represents a continuous relationship.',
        C: 'Direction (increasing vs. decreasing) does not determine discrete vs. continuous.',
        D: 'Passing through (0, 0) can happen in either discrete or continuous graphs.'
      },
      explain: 'Discrete graphs consist of distinct, unconnected points; continuous graphs are connected lines or curves.'
    }
  },

  q5: {
    medium: {
      level: 2,
      label: 'Bridge',
      skill: 'Writing Inequalities in Interval Notation',
      prompt: 'Write the inequality <span class="math">x &ge; 4</span> in <strong>interval notation</strong>.',
      options: [
        { id: 'A', html: '<span class="math">(4, &infin;)</span>' },
        { id: 'B', html: '<span class="math">[4, &infin;)</span>' },
        { id: 'C', html: '<span class="math">[4, &infin;]</span>' },
        { id: 'D', html: '<span class="math">(-&infin;, 4]</span>' }
      ],
      ans: ['B'],
      optionFeedback: {
        A: 'Parenthesis (4, ...) excludes 4, which would mean x > 4 instead of x ≥ 4.',
        B: 'Correct! ≥ uses a square bracket [ at 4, and ∞ always uses a parenthesis ).',
        C: 'Infinity (∞) is a concept, not a reachable number, so it NEVER uses a bracket ].',
        D: '(-∞, 4] represents x ≤ 4 (values less than or equal to 4), not x ≥ 4.'
      },
      explain: 'Because x ≥ 4 includes 4, start with bracket [4, and go upward to +∞ with parenthesis: [4, ∞).'
    },
    easy: {
      level: 1,
      label: 'Foundation',
      skill: 'Included vs. Excluded Endpoints',
      prompt: 'In interval notation, when do we use a square bracket <span class="math">[</span> or <span class="math">]</span> at a number?',
      options: [
        { id: 'A', html: 'When the endpoint is NOT included (<span class="math">&lt;</span> or <span class="math">&gt;</span>)' },
        { id: 'B', html: 'When the endpoint IS included (<span class="math">&le;</span> or <span class="math">&ge;</span>)' },
        { id: 'C', html: 'Always around <span class="math">&infin;</span> and <span class="math">-&infin;</span>' },
        { id: 'D', html: 'Only when the number is negative' }
      ],
      ans: ['B'],
      optionFeedback: {
        A: 'Strict inequalities (< or >) use parentheses ( or ), not brackets.',
        B: 'Correct! Brackets [ ] mean "or equal to" (closed dot / included endpoint).',
        C: 'Infinity always gets parentheses ( or ), never square brackets.',
        D: 'Sign of the number does not decide brackets vs. parentheses; ≤ / ≥ vs. < / > does.'
      },
      explain: 'Think of brackets [ ] as having flat corners matching the "equals bar" in ≤ and ≥.'
    }
  },

  q6: {
    medium: {
      level: 2,
      label: 'Bridge',
      skill: 'End Behavior of a Linear Function',
      prompt: 'For the line <span class="math">f(x) = 3x - 5</span>, what happens to <span class="math">y</span> as <span class="math">x &rarr; -&infin;</span> (far to the left)?',
      options: [
        { id: 'A', html: '<span class="math">y &rarr; -&infin;</span>' },
        { id: 'B', html: '<span class="math">y &rarr; +&infin;</span>' },
        { id: 'C', html: '<span class="math">y &rarr; -5</span>' },
        { id: 'D', html: '<span class="math">y &rarr; 0</span>' }
      ],
      ans: ['A'],
      optionFeedback: {
        A: 'Correct! Multiplying a huge negative x by +3 gives a huge negative y (line goes down on the left).',
        B: 'With positive slope 3, the line rises to +∞ on the right, not on the left.',
        C: '-5 is the y-intercept at x = 0, not where y goes as x heads to -∞.',
        D: 'A non-horizontal line keeps dropping forever to -∞ on one side and rising to +∞ on the other.'
      },
      explain: 'Test a large negative number like x = -1000: 3(-1000) - 5 = -3005, so as x -> -∞, y -> -∞.'
    },
    easy: {
      level: 1,
      label: 'Foundation',
      skill: 'Reading Infinity Direction Arrows',
      prompt: 'What does <span class="math">x &rarr; -&infin;</span> mean on a coordinate grid?',
      options: [
        { id: 'A', html: 'Moving far to the <strong>right</strong>' },
        { id: 'B', html: 'Moving far to the <strong>left</strong>' },
        { id: 'C', html: 'Moving straight <strong>up</strong>' },
        { id: 'D', html: 'Stopping at <span class="math">x = -1</span>' }
      ],
      ans: ['B'],
      optionFeedback: {
        A: 'Moving far to the right corresponds to x -> +∞.',
        B: 'Correct! Negative x-values lie to the left of the origin, so x -> -∞ means far left.',
        C: 'Up and down describe the y-axis (y -> ±∞), not x.',
        D: '-∞ grows negative without bound, never stopping at -1.'
      },
      explain: 'On the horizontal x-axis, negative numbers continue left forever: x -> -∞ means "far to the left."'
    }
  },

  q7: {
    medium: {
      level: 2,
      label: 'Bridge',
      skill: 'Comparing Function Minimums',
      prompt: 'Function <span class="math">f(x)</span> has a minimum value of <span class="math">-2</span>, and function <span class="math">g(x)</span> has a minimum value of <span class="math">1</span>. Which function has the <strong>lesser</strong> (lower) minimum?',
      options: [
        { id: 'A', html: '<span class="math">f(x)</span> because <span class="math">-2 &lt; 1</span>' },
        { id: 'B', html: '<span class="math">g(x)</span> because <span class="math">1 &gt; -2</span>' },
        { id: 'C', html: 'They are equal' },
        { id: 'D', html: 'Cannot tell without knowing <span class="math">x</span>' }
      ],
      ans: ['A'],
      optionFeedback: {
        A: 'Correct! "Lesser" means smaller/lower on the number line, and -2 is less than 1.',
        B: '1 is greater than -2, so g(x) has the higher minimum.',
        C: '-2 and 1 are different heights.',
        D: 'Minimum value already tells you the lowest y-height, regardless of x.'
      },
      explain: 'Compare the minimum output values directly: -2 is lower than 1 (-2 < 1), so f(x) has the lesser minimum.'
    },
    easy: {
      level: 1,
      label: 'Foundation',
      skill: 'Maximum / Minimum Value from a Vertex',
      prompt: 'If a U-shaped graph has its lowest point at <span class="math">(5, -4)</span>, what is its <strong>minimum value</strong>?',
      options: [
        { id: 'A', html: '<span class="math">5</span>' },
        { id: 'B', html: '<span class="math">-4</span>' },
        { id: 'C', html: '<span class="math">1</span>' },
        { id: 'D', html: '<span class="math">9</span>' }
      ],
      ans: ['B'],
      optionFeedback: {
        A: '5 is the x-coordinate (WHERE the minimum occurs), not the minimum height.',
        B: 'Correct! The minimum value is always the lowest y-coordinate, which is -4.',
        C: 'Do not add 5 + (-4); read the y-coordinate directly.',
        D: 'Do not subtract 5 - (-4); read the y-coordinate -4.'
      },
      explain: 'A function’s minimum or maximum value is always its y-coordinate (height). Here the lowest y is -4.'
    }
  },

  q8: {
    medium: {
      level: 2,
      label: 'Bridge',
      skill: 'Testing f(-x) vs. f(x)',
      prompt: 'For <span class="math">f(x) = x<sup>2</sup> + 3</span>, evaluate <span class="math">f(-2)</span> and compare it with <span class="math">f(2)</span>.',
      options: [
        { id: 'A', html: '<span class="math">f(-2) = -1</span>, different from <span class="math">f(2) = 7</span>' },
        { id: 'B', html: '<span class="math">f(-2) = 7</span>, which equals <span class="math">f(2) = 7</span>' },
        { id: 'C', html: '<span class="math">f(-2) = -7</span>, opposite of <span class="math">f(2) = 7</span>' },
        { id: 'D', html: '<span class="math">f(-2) = 1</span>, different from <span class="math">f(2) = 7</span>' }
      ],
      ans: ['B'],
      optionFeedback: {
        A: '(-2)² is +4, not -4! Squaring a negative makes it positive: 4 + 3 = 7.',
        B: 'Correct! (-2)² + 3 = 4 + 3 = 7 = f(2). Even functions match on opposite inputs (y-axis symmetry).',
        C: '(-2)² = +4, so both terms stay positive (4 + 3 = 7).',
        D: 'Multiply (-2)(-2) = +4, not -2.'
      },
      explain: 'Because (-2)² = +4, f(-2) = 4 + 3 = 7 = f(2). Points (-2, 7) and (2, 7) mirror across the y-axis.'
    },
    easy: {
      level: 1,
      label: 'Foundation',
      skill: 'Squaring Negative Numbers',
      prompt: 'Evaluate <span class="math">(-3)<sup>2</sup></span>.',
      options: [
        { id: 'A', html: '<span class="math">-9</span>' },
        { id: 'B', html: '<span class="math">-6</span>' },
        { id: 'C', html: '<span class="math">9</span>' },
        { id: 'D', html: '<span class="math">6</span>' }
      ],
      ans: ['C'],
      optionFeedback: {
        A: 'The parentheses include the minus sign: (-3)(-3) = +9, not -9.',
        B: 'An exponent of 2 means multiply (-3) by itself, not (-3) × 2.',
        C: 'Correct! (-3) × (-3) = +9 because two negatives multiply to a positive.',
        D: '(-3)² means (-3) × (-3) = 9, not 3 + 3.'
      },
      explain: 'With parentheses, (-3)² = (-3)(-3) = 9.'
    }
  },

  q9: {
    medium: {
      level: 2,
      label: 'Bridge',
      skill: 'Identifying a Relative Minimum',
      prompt: 'A smooth curve decreases until it reaches a valley at <span class="math">(-1, -4)</span>, then increases afterward. What feature is at <span class="math">(-1, -4)</span>?',
      options: [
        { id: 'A', html: 'Relative maximum at <span class="math">x = -1</span>' },
        { id: 'B', html: 'Relative minimum at <span class="math">x = -1</span>' },
        { id: 'C', html: 'Relative minimum at <span class="math">x = -4</span>' },
        { id: 'D', html: 'An x-intercept' }
      ],
      ans: ['B'],
      optionFeedback: {
        A: 'A valley (decreasing then increasing) is a low point (minimum), not a peak (maximum).',
        B: 'Correct! Decreasing-to-increasing forms a valley (relative minimum) located at x = -1.',
        C: '-4 is the y-coordinate (height), whereas x = -1 gives the horizontal location.',
        D: 'At (-1, -4), y = -4 ≠ 0, so it is not on the x-axis.'
      },
      explain: 'When a graph switches from going down to going up, the bottom of the valley is a relative minimum; its x-location is the first coordinate (-1).'
    },
    easy: {
      level: 1,
      label: 'Foundation',
      skill: 'Reading (x, y) Coordinates',
      prompt: 'In the ordered pair <span class="math">(2, -5)</span>, what is the <strong>x-value</strong>?',
      options: [
        { id: 'A', html: '<span class="math">-5</span>' },
        { id: 'B', html: '<span class="math">2</span>' },
        { id: 'C', html: '<span class="math">-3</span>' },
        { id: 'D', html: '<span class="math">5</span>' }
      ],
      ans: ['B'],
      optionFeedback: {
        A: '-5 is the second number, which is the y-coordinate.',
        B: 'Correct! Ordered pairs are always written (x, y), so the x-value is 2.',
        C: 'Do not add the two coordinates together.',
        D: 'Both value and slot matter: the x-coordinate is the first number, 2.'
      },
      explain: 'Coordinates are always listed alphabetically as (x, y): first x, second y.'
    }
  },

  q10: {
    medium: {
      level: 2,
      label: 'Bridge',
      skill: 'End Behavior of Even-Degree Negative Functions',
      prompt: 'Consider <span class="math">f(x) = -x<sup>2</sup></span>. Which describes its two ends?',
      options: [
        { id: 'A', html: 'Left goes up (<span class="math">+&infin;</span>), right goes up (<span class="math">+&infin;</span>)' },
        { id: 'B', html: 'Left goes down (<span class="math">-&infin;</span>), right goes down (<span class="math">-&infin;</span>)' },
        { id: 'C', html: 'Left goes down (<span class="math">-&infin;</span>), right goes up (<span class="math">+&infin;</span>)' },
        { id: 'D', html: 'Left goes up (<span class="math">+&infin;</span>), right goes down (<span class="math">-&infin;</span>)' }
      ],
      ans: ['B'],
      optionFeedback: {
        A: 'Both ends go up for +x², not -x².',
        B: 'Correct! x² is always positive for large ±x, and the leading minus sign flips both ends downward to -∞.',
        C: 'Opposite ends occur for odd powers like x³, not even powers like x².',
        D: 'Even powers always have matching ends (either both up or both down).'
      },
      explain: 'Because (-100)² = +10,000 and (+100)² = +10,000, the minus sign in -x² makes both ends go down to -∞.'
    },
    easy: {
      level: 1,
      label: 'Foundation',
      skill: 'Identifying the Leading Term',
      prompt: 'Which term is the <strong>leading term</strong> (highest power of <span class="math">x</span>) in <span class="math">3x - 4x<sup>2</sup> + 7</span>?',
      options: [
        { id: 'A', html: '<span class="math">3x</span>' },
        { id: 'B', html: '<span class="math">-4x<sup>2</sup></span>' },
        { id: 'C', html: '<span class="math">4x<sup>2</sup></span>' },
        { id: 'D', html: '<span class="math">7</span>' }
      ],
      ans: ['B'],
      optionFeedback: {
        A: '3x has exponent 1, which is smaller than exponent 2.',
        B: 'Correct! -4x² has the highest exponent (degree 2), and keep the negative sign attached to it.',
        C: 'Be sure to include the minus sign that belongs in front of 4x².',
        D: '7 is the constant term (degree 0), not the leading term.'
      },
      explain: 'The leading term is the term with the largest exponent on x, including its sign: -4x².'
    }
  },

  q11: {
    medium: {
      level: 2,
      label: 'Bridge',
      skill: 'Vertical Translation of Parent Line',
      prompt: 'Compared to the parent line <span class="math">y = x</span>, how does the graph of <span class="math">y = x + 5</span> shift?',
      options: [
        { id: 'A', html: '5 units up' },
        { id: 'B', html: '5 units down' },
        { id: 'C', html: '5 units left' },
        { id: 'D', html: '5 units right' }
      ],
      ans: ['A'],
      optionFeedback: {
        A: 'Correct! Adding +5 outside x increases every y-output by 5, shifting the graph up 5 units.',
        B: 'Shifting down 5 units would be y = x - 5.',
        C: 'Wait: horizontal shifts modify x inside grouping, whereas adding outside shifts vertically.',
        D: 'Adding outside x changes y-values vertically, not x-values horizontally.'
      },
      explain: 'Adding +k outside the parent formula moves every output up k units; here +5 moves y = x up 5 units.'
    },
    easy: {
      level: 1,
      label: 'Foundation',
      skill: 'Direction of Vertical Shifts',
      prompt: 'If every point <span class="math">(x, y)</span> on a graph changes to <span class="math">(x, y - 4)</span>, which way did the graph move?',
      options: [
        { id: 'A', html: '4 units up' },
        { id: 'B', html: '4 units down' },
        { id: 'C', html: '4 units right' },
        { id: 'D', html: '4 units left' }
      ],
      ans: ['B'],
      optionFeedback: {
        A: 'Moving up would add 4 to y -> (x, y + 4).',
        B: 'Correct! Subtracting 4 from each y-coordinate moves every point 4 units downward.',
        C: 'Left/right shifts change the x-coordinate, not y.',
        D: 'Subtracting from y moves vertically down, not left.'
      },
      explain: 'Since y controls vertical height, y - 4 lowers every point by 4 units.'
    }
  },

  q12: {
    medium: {
      level: 2,
      label: 'Bridge',
      skill: 'Absolute Value Shifts',
      prompt: 'How does <span class="math">y = |x - 5| + 2</span> shift from the parent graph <span class="math">y = |x|</span>?',
      options: [
        { id: 'A', html: 'Left 5, up 2' },
        { id: 'B', html: 'Right 5, up 2' },
        { id: 'C', html: 'Right 5, down 2' },
        { id: 'D', html: 'Left 2, up 5' }
      ],
      ans: ['B'],
      optionFeedback: {
        A: 'Remember inside |x - h| moves the opposite direction: x - 5 moves RIGHT 5, not left.',
        B: 'Correct! Inside (x - 5) shifts right 5; outside (+2) shifts up 2.',
        C: '+2 outside shifts up 2, not down.',
        D: '5 is inside (horizontal shift), and 2 is outside (vertical shift).'
      },
      explain: 'In y = |x - h| + k, h = +5 shifts right 5 and k = +2 shifts up 2.'
    },
    easy: {
      level: 1,
      label: 'Foundation',
      skill: 'Evaluating Absolute Value',
      prompt: 'Evaluate <span class="math">|-6| + 2</span>.',
      options: [
        { id: 'A', html: '<span class="math">-4</span>' },
        { id: 'B', html: '<span class="math">4</span>' },
        { id: 'C', html: '<span class="math">8</span>' },
        { id: 'D', html: '<span class="math">-8</span>' }
      ],
      ans: ['C'],
      optionFeedback: {
        A: 'Absolute value turns -6 into +6 before adding 2.',
        B: 'Don’t forget |-6| is +6, not +2 or -6; +6 + 2 = 8.',
        C: 'Correct! |-6| = 6, and 6 + 2 = 8.',
        D: 'Absolute value represents distance from 0, which is non-negative: |-6| = 6.'
      },
      explain: 'Distance from zero is never negative, so |-6| = 6, giving 6 + 2 = 8.'
    }
  },

  q13: {
    medium: {
      level: 2,
      label: 'Bridge',
      skill: 'Evaluating Linear Expressions at Negative Inputs',
      prompt: 'If <span class="math">f(x) = 2x - 7</span>, evaluate <span class="math">f(-4)</span>.',
      options: [
        { id: 'A', html: '<span class="math">1</span>' },
        { id: 'B', html: '<span class="math">-1</span>' },
        { id: 'C', html: '<span class="math">-15</span>' },
        { id: 'D', html: '<span class="math">15</span>' }
      ],
      ans: ['C'],
      optionFeedback: {
        A: '2(-4) is -8, not +8.',
        B: 'Check -8 - 7: both are negative, so you combine them to -15, not -1.',
        C: 'Correct! 2(-4) - 7 = -8 - 7 = -15.',
        D: 'Paying careful attention to minus signs: -8 - 7 stays negative (-15).'
      },
      explain: 'Substitute x = -4 carefully: 2(-4) - 7 = -8 - 7 = -15.'
    },
    easy: {
      level: 1,
      label: 'Foundation',
      skill: 'Testing Inequality Boundary Symbols',
      prompt: 'Which inequality includes the boundary value <span class="math">x = -3</span>?',
      options: [
        { id: 'A', html: '<span class="math">x &lt; -3</span>' },
        { id: 'B', html: '<span class="math">x &le; -3</span>' },
        { id: 'C', html: '<span class="math">x &gt; -3</span>' },
        { id: 'D', html: '<span class="math">x &ne; -3</span>' }
      ],
      ans: ['B'],
      optionFeedback: {
        A: 'x < -3 means strictly less than -3, so -3 itself is excluded.',
        B: 'Correct! The bar under ≤ means "less than OR equal to," so x = -3 satisfies it.',
        C: 'x > -3 means strictly greater than -3, so -3 itself is excluded.',
        D: 'x ≠ -3 specifically forbids x = -3.'
      },
      explain: 'Only ≤ and ≥ include the boundary value itself because of the "or equal to" bar.'
    }
  },

  q14: {
    medium: {
      level: 2,
      label: 'Bridge',
      skill: 'Solving a Two-Variable Inequality for y',
      prompt: 'Solve the linear inequality <span class="math">2y &lt; 4x - 6</span> for <span class="math">y</span>.',
      options: [
        { id: 'A', html: '<span class="math">y &lt; 2x - 3</span>' },
        { id: 'B', html: '<span class="math">y &gt; 2x - 3</span>' },
        { id: 'C', html: '<span class="math">y &lt; 2x - 6</span>' },
        { id: 'D', html: '<span class="math">y &lt; 4x - 3</span>' }
      ],
      ans: ['A'],
      optionFeedback: {
        A: 'Correct! Dividing both sides by positive 2 gives y < 2x - 3 without flipping the symbol.',
        B: 'Only flip the inequality sign when dividing by a NEGATIVE number; +2 keeps <.',
        C: 'Make sure to divide BOTH 4x and -6 by 2 (-6 ÷ 2 = -3).',
        D: 'Make sure to divide 4x by 2 as well (4x ÷ 2 = 2x).'
      },
      explain: 'Divide every term by +2: (2y)/2 < (4x - 6)/2 gives y < 2x - 3.'
    },
    easy: {
      level: 1,
      label: 'Foundation',
      skill: 'Dashed vs. Solid Boundary Lines',
      prompt: 'When graphing <span class="math">y &lt; 2x - 3</span>, should the boundary line be <strong>dashed</strong> or <strong>solid</strong>, and where do you shade?',
      options: [
        { id: 'A', html: 'Solid line, shaded above' },
        { id: 'B', html: 'Dashed line, shaded above' },
        { id: 'C', html: 'Dashed line, shaded below' },
        { id: 'D', html: 'Solid line, shaded below' }
      ],
      ans: ['C'],
      optionFeedback: {
        A: 'Neither matches: < uses a dashed line and "less than" shades below.',
        B: 'The line is dashed, but y < ... means smaller y-values (below the line), not above.',
        C: 'Correct! Strict < draws a dashed boundary line and shades below.',
        D: 'Solid lines are only for ≤ or ≥ (when the boundary is included).'
      },
      explain: '< (no equals bar) -> dashed line; y < ... (y is less) -> shade below the line.'
    }
  },

  q15: {
    medium: {
      level: 2,
      label: 'Bridge',
      skill: 'Testing Points in a Linear Inequality',
      prompt: 'Which point satisfies the inequality <span class="math">y &ge; -2x + 3</span>?',
      options: [
        { id: 'A', html: '<span class="math">(0, 0)</span>' },
        { id: 'B', html: '<span class="math">(1, 0)</span>' },
        { id: 'C', html: '<span class="math">(2, 1)</span>' },
        { id: 'D', html: '<span class="math">(-1, 2)</span>' }
      ],
      ans: ['C'],
      optionFeedback: {
        A: 'Plug in (0, 0): 0 ≥ -2(0) + 3 -> 0 ≥ 3, which is FALSE.',
        B: 'Plug in (1, 0): 0 ≥ -2(1) + 3 -> 0 ≥ 1, which is FALSE.',
        C: 'Correct! Plug in (2, 1): 1 ≥ -2(2) + 3 -> 1 ≥ -1, which is TRUE.',
        D: 'Plug in (-1, 2): 2 ≥ -2(-1) + 3 -> 2 ≥ 5, which is FALSE.'
      },
      explain: 'Substitute each (x, y) into y ≥ -2x + 3: for (2, 1), 1 ≥ -4 + 3 = -1 is true.'
    },
    easy: {
      level: 1,
      label: 'Foundation',
      skill: 'Testing the Origin (0, 0)',
      prompt: 'When you plug <span class="math">(0, 0)</span> into <span class="math">y &ge; -2x + 3</span>, what statement do you get?',
      options: [
        { id: 'A', html: '<span class="math">0 &ge; 3</span> (False)' },
        { id: 'B', html: '<span class="math">0 &ge; 3</span> (True)' },
        { id: 'C', html: '<span class="math">0 &ge; -2</span> (True)' },
        { id: 'D', html: '<span class="math">3 &ge; 0</span> (False)' }
      ],
      ans: ['A'],
      optionFeedback: {
        A: 'Correct! -2(0) + 3 = 3, leaving 0 ≥ 3, which is false.',
        B: '0 is smaller than 3, so 0 ≥ 3 is a false statement.',
        C: '-2 multiplies x = 0 to give 0, leaving +3 on the right side.',
        D: 'Left side is y = 0 and right side is 3 -> 0 ≥ 3.'
      },
      explain: 'Setting x = 0 and y = 0 yields 0 ≥ -2(0) + 3, or 0 ≥ 3, which is false.'
    }
  }
};
