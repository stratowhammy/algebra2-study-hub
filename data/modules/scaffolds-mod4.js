// Algebra 1 Scaffolded Questions (Level 2 Medium Bridge & Level 1 Easy Foundation)
// Paired 1-to-1 with Module 4 Diagnostic Questions q1..q14

export const MOD4_SCAFFOLDS = {
  q1: {
    medium: {
      level: 2,
      label: 'Bridge',
      skill: 'Writing Polynomials in Standard Form',
      prompt: 'Write <span class="math">4x - 7 + 5x<sup>3</sup> - 2x<sup>2</sup></span> in <strong>Standard Form</strong> and state its degree.',
      options: [
        { id: 'A', html: '<span class="math">5x<sup>3</sup> - 2x<sup>2</sup> + 4x - 7</span> (degree 3)' },
        { id: 'B', html: '<span class="math">-7 + 4x - 2x<sup>2</sup> + 5x<sup>3</sup></span> (degree 3)' },
        { id: 'C', html: '<span class="math">5x<sup>3</sup> + 2x<sup>2</sup> + 4x - 7</span> (degree 5)' },
        { id: 'D', html: '<span class="math">4x - 2x<sup>2</sup> + 5x<sup>3</sup> - 7</span> (degree 1)' }
      ],
      ans: ['A'],
      optionFeedback: {
        A: 'Correct! Standard Form orders exponents from highest (3) to lowest (0), giving degree 3.',
        B: 'That is ascending order instead of descending standard form.',
        C: 'Keep -2x² negative, and degree is the highest exponent (3), not the leading coefficient (5)!',
        D: 'Re-order from highest exponent x³ down to constant, and use highest exponent 3 as the degree.'
      },
      explain: 'Sort terms from greatest exponent to constant: 5x³ - 2x² + 4x - 7. Highest exponent is 3.'
    },
    easy: {
      level: 1,
      label: 'Foundation',
      skill: 'Finding Degree and Leading Term',
      prompt: 'What is the <strong>degree</strong> of <span class="math">7 + 3x<sup>2</sup> - 9x<sup>4</sup></span>?',
      options: [
        { id: 'A', html: '<span class="math">7</span>' },
        { id: 'B', html: '<span class="math">2</span>' },
        { id: 'C', html: '<span class="math">4</span>' },
        { id: 'D', html: '<span class="math">-9</span>' }
      ],
      ans: ['C'],
      optionFeedback: {
        A: '7 is the constant term (its degree is 0).',
        B: '2 is the exponent on 3x², which is smaller than 4.',
        C: 'Correct! The largest exponent on x in the polynomial is 4 (from -9x⁴).',
        D: '-9 is the leading coefficient, not the degree.'
      },
      explain: 'Degree = highest exponent on x anywhere in the polynomial. Here -9x⁴ has exponent 4.'
    }
  },

  q2: {
    medium: {
      level: 2,
      label: 'Bridge',
      skill: 'Even Degree with Positive Leading Coefficient',
      prompt: 'How do both ends of an <strong>even-degree</strong> polynomial with a <strong>positive</strong> leading coefficient behave (for example, <span class="math">y = 2x<sup>4</sup></span>)?',
      options: [
        { id: 'A', html: 'Left down (<span class="math">-&infin;</span>), right up (<span class="math">+&infin;</span>)' },
        { id: 'B', html: 'Both ends go up (<span class="math">+&infin;</span>)' },
        { id: 'C', html: 'Both ends go down (<span class="math">-&infin;</span>)' },
        { id: 'D', html: 'Left up (<span class="math">+&infin;</span>), right down (<span class="math">-&infin;</span>)' }
      ],
      ans: ['B'],
      optionFeedback: {
        A: 'Opposite ends happen for odd powers (like x³), not even powers.',
        B: 'Correct! An even power makes huge ±x values positive, and a positive coefficient keeps both ends rising to +∞.',
        C: 'Both ends go down only if the leading coefficient is negative.',
        D: 'Even powers always send left and right ends in the SAME vertical direction.'
      },
      explain: 'Even degree = same direction on both ends; positive leading coefficient = both ends point up (+∞).'
    },
    easy: {
      level: 1,
      label: 'Foundation',
      skill: 'Even Power of a Negative Number',
      prompt: 'What is the sign of <span class="math">(-10)<sup>4</sup></span>?',
      options: [
        { id: 'A', html: 'Positive (<span class="math">+10,000</span>)' },
        { id: 'B', html: 'Negative (<span class="math">-10,000</span>)' },
        { id: 'C', html: 'Negative (<span class="math">-40</span>)' },
        { id: 'D', html: 'Zero' }
      ],
      ans: ['A'],
      optionFeedback: {
        A: 'Correct! Multiplying an even count (4) of negative numbers gives a positive product.',
        B: 'Four minus signs pair up: (-)(-) · (-)(-) = (+)(+) = +.',
        C: 'Exponents mean repeated multiplication ((-10)·(-10)·(-10)·(-10)), not multiplication by 4.',
        D: 'Multiplying nonzero numbers never gives zero.'
      },
      explain: 'Any nonzero real number raised to an even power (2, 4, 6, ...) becomes positive.'
    }
  },

  q3: {
    medium: {
      level: 2,
      label: 'Bridge',
      skill: 'Naming Degree and Term Count Together',
      prompt: 'How do you classify the polynomial <span class="math">4x<sup>3</sup> + 7x</span>?',
      options: [
        { id: 'A', html: 'Quadratic binomial' },
        { id: 'B', html: 'Cubic binomial' },
        { id: 'C', html: 'Cubic trinomial' },
        { id: 'D', html: 'Quartic binomial' }
      ],
      ans: ['B'],
      optionFeedback: {
        A: 'Quadratic is degree 2, whereas 4x³ has degree 3.',
        B: 'Correct! Highest exponent 3 = cubic; 2 terms (4x³ and +7x) = binomial.',
        C: 'Count the terms: 4x³ and 7x are only 2 terms (binomial), not 3.',
        D: 'Quartic is degree 4, whereas highest exponent here is 3.'
      },
      explain: 'Degree 3 is called cubic, and 2 terms is called a binomial -> cubic binomial.'
    },
    easy: {
      level: 1,
      label: 'Foundation',
      skill: 'Monomial, Binomial, Trinomial Term Counts',
      prompt: 'How many terms does a <strong>binomial</strong> contain?',
      options: [
        { id: 'A', html: '<span class="math">1</span> term' },
        { id: 'B', html: '<span class="math">2</span> terms' },
        { id: 'C', html: '<span class="math">3</span> terms' },
        { id: 'D', html: '<span class="math">4</span> terms' }
      ],
      ans: ['B'],
      optionFeedback: {
        A: '1 term is a monomial (mono = one).',
        B: 'Correct! Prefix "bi-" (like bicycle) means 2 terms separated by + or -.',
        C: '3 terms is a trinomial (tri = three).',
        D: '4 or more terms is simply called a polynomial of N terms.'
      },
      explain: 'Prefixes tell term count: monomial (1), binomial (2), trinomial (3).'
    }
  },

  q4: {
    medium: {
      level: 2,
      label: 'Bridge',
      skill: 'Matching Degree to Name (Constant, Linear, Quadratic, Cubic)',
      prompt: 'What is the degree name for a polynomial whose highest exponent is <span class="math">2</span> (such as <span class="math">5x<sup>2</sup> + x - 3</span>)?',
      options: [
        { id: 'A', html: 'Linear' },
        { id: 'B', html: 'Quadratic' },
        { id: 'C', html: 'Cubic' },
        { id: 'D', html: 'Constant' }
      ],
      ans: ['B'],
      optionFeedback: {
        A: 'Linear polynomials have degree 1 (highest term x¹).',
        B: 'Correct! Degree 2 polynomials are always named quadratic.',
        C: 'Cubic polynomials have degree 3.',
        D: 'Constant polynomials have degree 0 (just a number).'
      },
      explain: 'Degree names: 0 = constant, 1 = linear, 2 = quadratic, 3 = cubic, 4 = quartic.'
    },
    easy: {
      level: 1,
      label: 'Foundation',
      skill: 'Counting Terms in a Polynomial',
      prompt: 'Classify <span class="math">5x<sup>2</sup> - 3x + 8</span> by its <strong>number of terms</strong>.',
      options: [
        { id: 'A', html: 'Monomial (1 term)' },
        { id: 'B', html: 'Binomial (2 terms)' },
        { id: 'C', html: 'Trinomial (3 terms)' },
        { id: 'D', html: '4-term polynomial' }
      ],
      ans: ['C'],
      optionFeedback: {
        A: 'There are + and - signs separating multiple terms.',
        B: 'Count all parts: 5x², -3x, and +8 make 3 terms.',
        C: 'Correct! 5x², -3x, and +8 are 3 separate terms -> trinomial.',
        D: 'There are only 3 terms here, not 4.'
      },
      explain: 'Count terms separated by + or -: (5x²), (-3x), (+8) = 3 terms -> trinomial.'
    }
  },

  q5: {
    medium: {
      level: 2,
      label: 'Bridge',
      skill: 'Adding Two Trinomials',
      prompt: 'Simplify <span class="math">(3x<sup>2</sup> - 4x + 5) + (2x<sup>2</sup> + 7x - 1)</span>.',
      options: [
        { id: 'A', html: '<span class="math">5x<sup>4</sup> + 3x + 4</span>' },
        { id: 'B', html: '<span class="math">5x<sup>2</sup> + 3x + 4</span>' },
        { id: 'C', html: '<span class="math">5x<sup>2</sup> - 11x + 6</span>' },
        { id: 'D', html: '<span class="math">6x<sup>2</sup> + 3x + 4</span>' }
      ],
      ans: ['B'],
      optionFeedback: {
        A: 'When adding like terms (3x² + 2x²), keep the exponent x² unchanged—never add exponents!',
        B: 'Correct! (3+2)x² + (-4+7)x + (5-1) = 5x² + 3x + 4.',
        C: 'Check signs carefully: -4x + 7x = +3x and 5 + (-1) = +4.',
        D: 'Add 3 + 2 = 5, don’t multiply 3 × 2.'
      },
      explain: 'Group like powers and add coefficients while keeping exponents unchanged: 5x² + 3x + 4.'
    },
    easy: {
      level: 1,
      label: 'Foundation',
      skill: 'Combining Like Terms',
      prompt: 'Simplify by combining like terms: <span class="math">4x<sup>2</sup> - 6x + 3x<sup>2</sup> + 2x</span>.',
      options: [
        { id: 'A', html: '<span class="math">7x<sup>2</sup> - 4x</span>' },
        { id: 'B', html: '<span class="math">3x<sup>3</sup></span>' },
        { id: 'C', html: '<span class="math">7x<sup>4</sup> - 8x</span>' },
        { id: 'D', html: '<span class="math">7x<sup>2</sup> - 8x</span>' }
      ],
      ans: ['A'],
      optionFeedback: {
        A: 'Correct! 4x² + 3x² = 7x² and -6x + 2x = -4x.',
        B: 'Do not mix x² terms with x terms into x³.',
        C: 'Adding like terms never changes x² into x⁴.',
        D: '-6 + 2 = -4, not -8.'
      },
      explain: 'Add matching powers separately: (4x² + 3x²) = 7x² and (-6x + 2x) = -4x.'
    }
  },

  q6: {
    medium: {
      level: 2,
      label: 'Bridge',
      skill: 'Subtracting Polynomials Carefully',
      prompt: 'Simplify <span class="math">(6x<sup>2</sup> + 2x - 3) - (2x<sup>2</sup> - 5x + 4)</span>.',
      options: [
        { id: 'A', html: '<span class="math">4x<sup>2</sup> - 3x + 1</span>' },
        { id: 'B', html: '<span class="math">4x<sup>2</sup> + 7x - 7</span>' },
        { id: 'C', html: '<span class="math">4x<sup>2</sup> + 7x + 1</span>' },
        { id: 'D', html: '<span class="math">4x<sup>2</sup> - 3x - 7</span>' }
      ],
      ans: ['B'],
      optionFeedback: {
        A: 'You forgot to distribute the minus sign to -5x and +4 inside the second parentheses!',
        B: 'Correct! 6x² + 2x - 3 - 2x² + 5x - 4 = 4x² + 7x - 7.',
        C: '-(+4) becomes -4, so -3 - 4 = -7, not +1.',
        D: '-(-5x) becomes +5x, so 2x + 5x = +7x.'
      },
      explain: 'Flip every sign in the subtracted group first: 6x² + 2x - 3 - 2x² + 5x - 4 = 4x² + 7x - 7.'
    },
    easy: {
      level: 1,
      label: 'Foundation',
      skill: 'Distributing a Minus Sign Across Parentheses',
      prompt: 'Simplify by distributing the negative sign: <span class="math">-(2x<sup>2</sup> - 5x + 4)</span>.',
      options: [
        { id: 'A', html: '<span class="math">-2x<sup>2</sup> - 5x + 4</span>' },
        { id: 'B', html: '<span class="math">-2x<sup>2</sup> + 5x - 4</span>' },
        { id: 'C', html: '<span class="math">-2x<sup>2</sup> + 5x + 4</span>' },
        { id: 'D', html: '<span class="math">2x<sup>2</sup> + 5x - 4</span>' }
      ],
      ans: ['B'],
      optionFeedback: {
        A: 'A negative outside parentheses flips ALL three signs inside, not just the first term.',
        B: 'Correct! Every term’s sign flips: +2x² -> -2x², -5x -> +5x, +4 -> -4.',
        C: 'Don’t forget to flip +4 to -4 as well.',
        D: 'The first term +2x² also flips to -2x².'
      },
      explain: 'Multiply every term inside by -1, reversing every single sign: -2x² + 5x - 4.'
    }
  },

  q7: {
    medium: {
      level: 2,
      label: 'Bridge',
      skill: 'Multiplying Binomials (FOIL)',
      prompt: 'Multiply and simplify: <span class="math">(x + 4)(x - 2)</span>.',
      options: [
        { id: 'A', html: '<span class="math">x<sup>2</sup> - 8</span>' },
        { id: 'B', html: '<span class="math">x<sup>2</sup> + 2x - 8</span>' },
        { id: 'C', html: '<span class="math">x<sup>2</sup> - 2x - 8</span>' },
        { id: 'D', html: '<span class="math">x<sup>2</sup> + 6x - 8</span>' }
      ],
      ans: ['B'],
      optionFeedback: {
        A: 'Make sure to include Outer (-2x) and Inner (+4x) middle terms!',
        B: 'Correct! x² - 2x + 4x - 8 = x² + 2x - 8.',
        C: '+4x - 2x = +2x, positive because 4 > 2.',
        D: 'Check your signs: 4 + (-2) = +2, not +6.'
      },
      explain: 'FOIL: x·x - 2x + 4x - 8 = x² + 2x - 8.'
    },
    easy: {
      level: 1,
      label: 'Foundation',
      skill: 'Distributing a Monomial Over a Trinomial',
      prompt: 'Expand <span class="math">x(x<sup>2</sup> - 3x + 4)</span>.',
      options: [
        { id: 'A', html: '<span class="math">x<sup>3</sup> - 3x + 4</span>' },
        { id: 'B', html: '<span class="math">x<sup>3</sup> - 3x<sup>2</sup> + 4x</span>' },
        { id: 'C', html: '<span class="math">x<sup>2</sup> - 3x<sup>2</sup> + 4x</span>' },
        { id: 'D', html: '<span class="math">x<sup>3</sup> - 3x<sup>2</sup> + 4</span>' }
      ],
      ans: ['B'],
      optionFeedback: {
        A: 'Multiply x by EVERY term inside parentheses, raising each term’s x exponent by 1.',
        B: 'Correct! x·x² = x³, x·(-3x) = -3x², and x·4 = 4x.',
        C: 'x · x² = x¹⁺² = x³, not x².',
        D: 'Remember to multiply x by the constant +4 too (giving +4x).'
      },
      explain: 'Distribute x to each term and add 1 to each exponent: x³ - 3x² + 4x.'
    }
  },

  q8: {
    medium: {
      level: 2,
      label: 'Bridge',
      skill: 'Multiplying Two-Term Higher-Degree Polynomials',
      prompt: 'Multiply and simplify: <span class="math">(x<sup>2</sup> + 2x)(x - 3)</span>.',
      options: [
        { id: 'A', html: '<span class="math">x<sup>3</sup> - 6x</span>' },
        { id: 'B', html: '<span class="math">x<sup>3</sup> - x<sup>2</sup> - 6x</span>' },
        { id: 'C', html: '<span class="math">x<sup>3</sup> + x<sup>2</sup> - 6x</span>' },
        { id: 'D', html: '<span class="math">x<sup>3</sup> - 5x<sup>2</sup> - 6x</span>' }
      ],
      ans: ['B'],
      optionFeedback: {
        A: 'You forgot the middle x² terms (-3x² + 2x²) when multiplying!',
        B: 'Correct! x³ - 3x² + 2x² - 6x = x³ - x² - 6x.',
        C: '-3x² + 2x² = -1x², not +1x².',
        D: 'Notice 2x · x is +2x², so combine -3x² + 2x² = -x².'
      },
      explain: 'Distribute: x²(x - 3) + 2x(x - 3) = x³ - 3x² + 2x² - 6x = x³ - x² - 6x.'
    },
    easy: {
      level: 1,
      label: 'Foundation',
      skill: 'Product Rule for Exponents',
      prompt: 'Simplify <span class="math">(x<sup>2</sup>)(x<sup>2</sup>)</span> using exponent laws.',
      options: [
        { id: 'A', html: '<span class="math">2x<sup>2</sup></span>' },
        { id: 'B', html: '<span class="math">x<sup>4</sup></span>' },
        { id: 'C', html: '<span class="math">2x<sup>4</sup></span>' },
        { id: 'D', html: '<span class="math">x<sup>2</sup></span>' }
      ],
      ans: ['B'],
      optionFeedback: {
        A: '2x² is x² + x² (addition), whereas multiplication adds the exponents!',
        B: 'Correct! When multiplying matching bases, add exponents: x²⁺² = x⁴.',
        C: 'The coefficients are 1 × 1 = 1, not 2.',
        D: 'Multiplying x² by x² changes the exponent (2 + 2 = 4).'
      },
      explain: 'Product rule: xᵃ · xᵇ = xᵃ⁺ᵇ, so x² · x² = x²⁺² = x⁴.'
    }
  },

  q9: {
    medium: {
      level: 2,
      label: 'Bridge',
      skill: 'Multiplying a Monomial by a Binomial',
      prompt: 'Simplify <span class="math">5x<sup>2</sup>(4x - 3)</span>.',
      options: [
        { id: 'A', html: '<span class="math">20x<sup>2</sup> - 15</span>' },
        { id: 'B', html: '<span class="math">20x<sup>3</sup> - 15x<sup>2</sup></span>' },
        { id: 'C', html: '<span class="math">9x<sup>3</sup> - 8x<sup>2</sup></span>' },
        { id: 'D', html: '<span class="math">20x<sup>3</sup> - 3</span>' }
      ],
      ans: ['B'],
      optionFeedback: {
        A: 'Multiply x² by BOTH 4x (giving x³) and -3 (keeping x²).',
        B: 'Correct! 5x² · 4x = 20x³ and 5x² · (-3) = -15x².',
        C: 'Multiply coefficients (5 × 4 = 20, 5 × -3 = -15), don’t add them.',
        D: 'Remember to distribute 5x² to -3 as well!'
      },
      explain: 'Multiply coefficients and add x exponents: 5x²·4x = 20x³ and 5x²·(-3) = -15x².'
    },
    easy: {
      level: 1,
      label: 'Foundation',
      skill: 'Multiplying Two Monomials',
      prompt: 'Simplify <span class="math">(3x<sup>2</sup>)(5x)</span>.',
      options: [
        { id: 'A', html: '<span class="math">8x<sup>3</sup></span>' },
        { id: 'B', html: '<span class="math">15x<sup>2</sup></span>' },
        { id: 'C', html: '<span class="math">15x<sup>3</sup></span>' },
        { id: 'D', html: '<span class="math">15x</span>' }
      ],
      ans: ['C'],
      optionFeedback: {
        A: 'Multiply coefficients (3 × 5 = 15), only add the exponents.',
        B: 'Remember x has an invisible exponent of 1: x² · x¹ = x³.',
        C: 'Correct! (3 · 5)(x² · x¹) = 15x³.',
        D: 'Do not lose the x² factor when multiplying!'
      },
      explain: 'Multiply numbers (3 × 5 = 15) and add exponents (2 + 1 = 3): 15x³.'
    }
  },

  q10: {
    medium: {
      level: 2,
      label: 'Bridge',
      skill: 'Dividing Quadratics by Factoring & Canceling',
      prompt: 'Divide <span class="math"><span class="frac"><span>x<sup>2</sup> + 5x + 6</span><span>x + 2</span></span></span> (for <span class="math">x &ne; -2</span>).',
      options: [
        { id: 'A', html: '<span class="math">x + 4</span>' },
        { id: 'B', html: '<span class="math">x + 3</span>' },
        { id: 'C', html: '<span class="math">x - 3</span>' },
        { id: 'D', html: '<span class="math">x<sup>2</sup> + 3</span>' }
      ],
      ans: ['B'],
      optionFeedback: {
        A: 'Check (x + 2)(x + 4) = x² + 6x + 8 (not x² + 5x + 6).',
        B: 'Correct! Factor the numerator into (x + 2)(x + 3), then cancel (x + 2) to get x + 3.',
        C: '(x + 2)(x - 3) ends in -6, not +6.',
        D: 'x² ÷ x reduces the degree to x¹, not x².'
      },
      explain: 'x² + 5x + 6 factors as (x + 2)(x + 3). Dividing by (x + 2) leaves x + 3.'
    },
    easy: {
      level: 1,
      label: 'Foundation',
      skill: 'Dividing a Polynomial by a Monomial',
      prompt: 'Divide term by term: <span class="math"><span class="frac"><span>6x<sup>3</sup> - 9x<sup>2</sup></span><span>3x</span></span></span>.',
      options: [
        { id: 'A', html: '<span class="math">2x<sup>2</sup> - 9x<sup>2</sup></span>' },
        { id: 'B', html: '<span class="math">2x<sup>2</sup> - 3x</span>' },
        { id: 'C', html: '<span class="math">2x<sup>3</sup> - 3x<sup>2</sup></span>' },
        { id: 'D', html: '<span class="math">3x<sup>2</sup> - 6x</span>' }
      ],
      ans: ['B'],
      optionFeedback: {
        A: 'You must divide BOTH numerator terms by 3x, including -9x²!',
        B: 'Correct! (6x³)/(3x) = 2x² and (-9x²)/(3x) = -3x.',
        C: 'Subtract exponent 1 from each term when dividing by x: x³/x = x² and x²/x = x.',
        D: 'Divide coefficients by 3 (6 ÷ 3 = 2, 9 ÷ 3 = 3), don’t subtract 3.'
      },
      explain: 'Split into two fractions: (6x³)/(3x) - (9x²)/(3x) = 2x² - 3x.'
    }
  },

  q11: {
    medium: {
      level: 2,
      label: 'Bridge',
      skill: 'Missing Term Placeholders in Polynomial Division',
      prompt: 'Before dividing <span class="math">3x<sup>3</sup> + 4x - 2</span> by <span class="math">x - 1</span>, how must you list the dividend coefficients?',
      options: [
        { id: 'A', html: '<span class="math">3, 4, -2</span>' },
        { id: 'B', html: '<span class="math">3, 0, 4, -2</span>' },
        { id: 'C', html: '<span class="math">3, 1, 4, -2</span>' },
        { id: 'D', html: '<span class="math">3, 4, 0, -2</span>' }
      ],
      ans: ['B'],
      optionFeedback: {
        A: 'Notice there is NO x² term! You must put a 0 placeholder so powers line up.',
        B: 'Correct! 3x³ + 0x² + 4x - 2 uses coefficients 3, 0, 4, -2.',
        C: 'A missing term has coefficient 0, not 1 (1x² would change the polynomial).',
        D: 'The missing term is x² (second slot), not the x term.'
      },
      explain: 'Insert 0 for any skipped power in descending order: x³ -> x² (0) -> x¹ -> constant -> 3, 0, 4, -2.'
    },
    easy: {
      level: 1,
      label: 'Foundation',
      skill: 'Divisor Root in (x - k)',
      prompt: 'If you divide a polynomial by <span class="math">(x - 2)</span>, what root <span class="math">k</span> makes the divisor zero (for synthetic division)?',
      options: [
        { id: 'A', html: '<span class="math">-2</span>' },
        { id: 'B', html: '<span class="math">2</span>' },
        { id: 'C', html: '<span class="math">0</span>' },
        { id: 'D', html: '<span class="math"><span class="frac"><span>1</span><span>2</span></span></span>' }
      ],
      ans: ['B'],
      optionFeedback: {
        A: 'Set x - 2 = 0: solving gives +2, not -2.',
        B: 'Correct! Solving x - 2 = 0 gives k = +2.',
        C: '0 - 2 = -2 ≠ 0.',
        D: 'Only divide if x has a leading coefficient other than 1.'
      },
      explain: 'Always set the divisor equal to 0: x - 2 = 0 -> x = +2.'
    }
  },

  q12: {
    medium: {
      level: 2,
      label: 'Bridge',
      skill: 'First Quotient Term in Polynomial Long Division',
      prompt: 'When starting long division of <span class="math">x<sup>3</sup> + 5x<sup>2</sup> - 4</span> by <span class="math">x<sup>2</sup> + 2x - 1</span>, what is the <strong>first term</strong> of the quotient?',
      options: [
        { id: 'A', html: '<span class="math">1</span>' },
        { id: 'B', html: '<span class="math">x</span>' },
        { id: 'C', html: '<span class="math">x<sup>2</sup></span>' },
        { id: 'D', html: '<span class="math">5</span>' }
      ],
      ans: ['B'],
      optionFeedback: {
        A: 'x³ ÷ x² = x¹ = x, not 1.',
        B: 'Correct! Divide the leading term of the dividend (x³) by the leading term of the divisor (x²): x³ / x² = x.',
        C: 'x² · x² would give x⁴, which is too high.',
        D: 'Focus only on the highest-degree leading terms first: x³ ÷ x² = x.'
      },
      explain: 'Divide leading terms: x³ ÷ x² = x, so x is the first term placed in the quotient.'
    },
    easy: {
      level: 1,
      label: 'Foundation',
      skill: 'Subtracting Vertically in Long Division',
      prompt: 'In a long-division step, subtract <span class="math">(x<sup>3</sup> + x<sup>2</sup> - x)</span> from <span class="math">(x<sup>3</sup> + 3x<sup>2</sup> + 2x)</span>.',
      options: [
        { id: 'A', html: '<span class="math">2x<sup>2</sup> + x</span>' },
        { id: 'B', html: '<span class="math">2x<sup>2</sup> + 3x</span>' },
        { id: 'C', html: '<span class="math">4x<sup>2</sup> + x</span>' },
        { id: 'D', html: '<span class="math">2x<sup>2</sup> - 3x</span>' }
      ],
      ans: ['B'],
      optionFeedback: {
        A: 'Careful on +2x - (-x): subtracting negative x ADDS x -> 2x + x = +3x!',
        B: 'Correct! (x³ - x³) = 0, (3x² - x²) = 2x², and (2x - (-x)) = 3x.',
        C: 'Subtract 3x² - 1x² = 2x², don’t add them.',
        D: 'Check the sign on x: +2x - (-1x) = +3x.'
      },
      explain: 'Subtract term by term: (x³ - x³) + (3x² - x²) + (2x - (-x)) = 2x² + 3x.'
    }
  },

  q13: {
    medium: {
      level: 2,
      label: 'Bridge',
      skill: 'Zeros from Factored Polynomial Form',
      prompt: 'What are the real solutions (x-intercepts) of <span class="math">(x + 4)(x - 1)(x - 5) = 0</span>?',
      options: [
        { id: 'A', html: '<span class="math">4, -1, -5</span>' },
        { id: 'B', html: '<span class="math">-4, 1, 5</span>' },
        { id: 'C', html: '<span class="math">-4, -1, -5</span>' },
        { id: 'D', html: '<span class="math">4, 1, 5</span>' }
      ],
      ans: ['B'],
      optionFeedback: {
        A: 'Every factor flips sign when solved for 0: x + 4 = 0 gives -4, and x - 1 = 0 gives +1.',
        B: 'Correct! Set each factor to 0 -> x = -4, x = 1, x = 5.',
        C: 'x - 1 = 0 solves to +1 and x - 5 = 0 solves to +5.',
        D: 'x + 4 = 0 solves to -4 (subtract 4 from both sides).'
      },
      explain: 'By the Zero Product Property, set each factor = 0: x = -4, x = 1, and x = 5.'
    },
    easy: {
      level: 1,
      label: 'Foundation',
      skill: 'One-Step Zero Factor Solution',
      prompt: 'Solve for <span class="math">x</span>: <span class="math">x + 6 = 0</span>.',
      options: [
        { id: 'A', html: '<span class="math">x = 6</span>' },
        { id: 'B', html: '<span class="math">x = -6</span>' },
        { id: 'C', html: '<span class="math">x = 0</span>' },
        { id: 'D', html: '<span class="math">x = <span class="frac"><span>1</span><span>6</span></span></span>' }
      ],
      ans: ['B'],
      optionFeedback: {
        A: '6 + 6 = 12 ≠ 0.',
        B: 'Correct! Subtract 6 from both sides: x = -6.',
        C: '0 + 6 = 6 ≠ 0.',
        D: 'Undo addition by subtracting 6, not dividing.'
      },
      explain: 'Subtract 6 from both sides to isolate x: x = -6.'
    }
  },

  q14: {
    medium: {
      level: 2,
      label: 'Bridge',
      skill: 'Turning Points Rule (n - 1)',
      prompt: 'A polynomial has <strong>degree 4</strong>. What is the <strong>maximum number of turning points</strong> (peaks and valleys) its graph can have?',
      options: [
        { id: 'A', html: '<span class="math">4</span>' },
        { id: 'B', html: '<span class="math">3</span>' },
        { id: 'C', html: '<span class="math">5</span>' },
        { id: 'D', html: '<span class="math">2</span>' }
      ],
      ans: ['B'],
      optionFeedback: {
        A: '4 is the maximum number of real zeros (x-intercepts), whereas turning points max out at n - 1.',
        B: 'Correct! A degree-n polynomial has at most n - 1 turning points: 4 - 1 = 3.',
        C: 'Turning points are always strictly fewer than the degree.',
        D: 'A W-shaped quartic (degree 4) can bend 3 times (two valleys and one peak).'
      },
      explain: 'Rule: a polynomial of degree n has at most n - 1 turning points. For degree 4, 4 - 1 = 3.'
    },
    easy: {
      level: 1,
      label: 'Foundation',
      skill: 'Turning Point of a Parabola (Degree 2)',
      prompt: 'How many turning points (changes between decreasing and increasing) does a quadratic parabola <span class="math">y = x<sup>2</sup></span> (degree 2) have?',
      options: [
        { id: 'A', html: '<span class="math">0</span>' },
        { id: 'B', html: '<span class="math">1</span>' },
        { id: 'C', html: '<span class="math">2</span>' },
        { id: 'D', html: '<span class="math">3</span>' }
      ],
      ans: ['B'],
      optionFeedback: {
        A: 'A straight line (degree 1) has 0 turning points; a parabola bends once at its vertex.',
        B: 'Correct! A U-shaped parabola switches direction once at its vertex -> 1 turning point (2 - 1 = 1).',
        C: '2 is the degree of x², not its turning point count.',
        D: 'A parabola only has one vertex where direction reverses.'
      },
      explain: 'A parabola goes down on the left, turns once at its vertex (1 turning point), then goes up on the right.'
    }
  }
};
