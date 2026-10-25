# Chapter 7: Polynomial Fraction Description

Course part: Part II, lecturer Prof. Su Rong (School of EEE).

Source: [lecture-07-polynomial-fraction-description.pdf](lecture-07-polynomial-fraction-description.pdf) (full transcription: [lecture-07-polynomial-fraction-description.md](lecture-07-polynomial-fraction-description.md)) (50 slides). The first slide reads "Lecture 7". The proof of Theorem 7.9 cites "Lemma 8.18", "Theorem 8.16" and "Theorem 8.17", numbers that do not exist in this deck (apparently carried over from another numbering; Lemma 8.18 is this deck's Lemma 7.1). The applications follow in [Chapter 8](../08-polynomial-fraction-applications/README.md).

Abbreviations: RPF / LPF = right / left polynomial fraction; CRPFD / CLPFD = coprime right / left polynomial fraction description; CRD, GCRD = (greatest) common right divisor; CLD, GCLD the left versions.

## Study summary

A polynomial fraction description (PFD) writes a transfer matrix as a ratio of polynomial matrices, the MIMO analogue of `n(s)/d(s)`. It exposes structure (degree, poles, zeros) that the state-space form hides.

### Polynomial matrices (slides 1 to 3)
- Definition 7.1: a square polynomial matrix `P(s)` is nonsingular if `det P(s)` is a nonzero polynomial (`det P(s_0) != 0` for all but finitely many `s_0`) and unimodular if `det P(s)` is a nonzero real number (equivalently `P^{-1}(s)` is also polynomial). Example 7.1: one nonsingular, one singular (`det = 0`), one unimodular matrix (`det = -2`).
- Definition 7.2: rank of a polynomial matrix = order of the largest minor that is not identically zero; multiplying by nonsingular polynomial matrices keeps the rank.

### Fractions, characteristic polynomial, McMillan degree (slides 4 to 7)
- Definition 7.3: RPF `G = N D^{-1}` (`D` is `m x m` nonsingular), LPF `G = D_L^{-1} N_L` (`D_L` is `p x p`); the degree of a fraction is `deg det D(s)` (or `deg det D_L(s)`).
- Definition 7.4: the characteristic polynomial of a proper rational `G(s)` is the least common denominator of all its minors; its degree is the McMillan degree `delta G`. Example 7.3: `delta G_1 = 1` (the 2x2 minor vanishes), `delta G_2 = 2`. Example 7.4: `delta G_3 = 4` from the three 2x2 minors.
- Elementary fraction: `G = N_d (d I)^{-1}` with `d(s)` the least common multiple of the entry denominators and `N_d = d G`; this always works but is usually not coprime.

### Divisors and GCRD (slides 7 to 20)
- Definition 7.5: `R(s)` is a right divisor of `P(s)` if `P = P_tilde R`. Definition 7.6: common right divisor of `N` and `D`; a GCRD is one that every other CRD divides on the right; `N`, `D` are right coprime if every CRD is unimodular.
- Removing a CRD `R` gives `N R^{-1}`, `D R^{-1}`, another RPF of lower degree (`deg det D = deg det D_tilde + deg det R`); removing a GCRD gives a coprime fraction.
- Theorem 7.1: if a unimodular `U(s)` gives `U [D; N] = [R; 0]`, then `R` is a GCRD, and `R = U_11 D + U_12 N`.
- Elementary row operations (swap rows, scale a row by a nonzero real, add a polynomial multiple of one row to another) are exactly left multiplication by unimodular matrices. Theorem 7.2: they bring `[D; N]` to row Hermite form (upper triangular, monic diagonal, entries above each diagonal entry of lower degree); the procedure works column by column, bringing the lowest-degree entry up and reducing the others by polynomial division. Examples 7.6 and 7.7 compute GCRDs this way.

### Coprimeness tests (slides 21 to 28)
- Theorem 7.3: for nonsingular `D`, these are equivalent: (i) `N`, `D` right coprime; (ii) Bezout identity `X N + Y D = I`; (iii) `rank [D(s_0); N(s_0)] = m` for every complex `s_0`. In practice test (iii) only at the roots of `det D(s)`; Example 7.8 checks that the 2x2 minors of `[D; N]` have no common root.
- Theorem 7.4: any two CRPFDs of the same `G` differ by a unimodular right factor: `N = N_a U`, `D = D_a U`.
- Example 7.9: start from an elementary fraction (`D` diagonal), see that `rank [D(0); N(0)] < 3`, compute a GCRD `R(s)` by row operations, and form the CRPFD `N R^{-1}`, `D R^{-1}`.

### Left fractions (slides 29 to 38)
- Left divisors, CLD, GCLD and left coprimeness mirror the right versions with column operations: Theorem 7.5 (`[D N] U = [L 0]`), Theorem 7.6 (column Hermite form), Theorem 7.7 (Bezout `N X + D Y = I`, `rank [D(s_0) N(s_0)] = q`), Theorem 7.8 (uniqueness up to a unimodular left factor).
- Lemma 7.1: block determinant and inverse through the Schur complement `V_a = V_22 - V_21 V_11^{-1} V_12`.
- Theorem 7.9: for a CRPFD `N D^{-1}` and a CLPFD `D_L^{-1} N_L` of the same strictly proper `G`, `det D(s) = alpha det D_L(s)` with a constant `alpha != 0`, so both have the same degree and the same roots.

### Column and row degrees (slides 39 to 50)
- Definition 7.10: column degree `c_j[P]` = highest degree in column `j`; the column degree coefficient matrix `P_hc` collects the coefficients of `s^{c_j}`; `P = P_hc diag{s^{c_j}} + P_l(s)`. `P` is column reduced if `deg det P = sum_j c_j[P]` (in general `<=`).
- Theorem 7.10: a nonsingular `P` is column reduced iff `P_hc` is invertible, because `det P(s) s^{-sum c_j} -> det P_hc` as `s -> inf`.
- Example 7.11: two CRPFDs of the same `G` can have different column degrees (`D` with degrees 1, 1 is column reduced; `D_a = D U` with degrees 3, 1 is not). A non-column-reduced `D` is fixed by elementary column operations on `[D; I]`: the lower block records the unimodular `U`, and `N` is replaced by `N U`.
- Theorem 7.11: if `N D^{-1}` is strictly proper then `c_j[N] < c_j[D]`; the converse needs `D` column reduced (Example 7.12: `c_j[N] < c_j[D]` but `N D^{-1} = [0 1]`, because `D_hc` is singular).
- Row versions: Definition 7.11 (`r_i[P]`, `P_hr`, row reduced), Theorems 7.12 and 7.13.
- Conclusion: a strictly proper `G` can always be written as a CRPFD with column-reduced `D` or a CLPFD with row-reduced `D_L`, both of degree `n = sum c_j[D] = sum r_i[D_L]`. This `n` is the McMillan degree used in Chapter 8.

## Source notes

The deck has many typos and a few slips in worked arithmetic, kept in the transcription with `<!-- sic -->` markers. Ones that affect formulas: Example 7.1 calls `P_1` "nonlinear" (nonsingular); Example 7.3 writes `det G_1` for `det G_2`; in Example 7.7 (slide 19) two printed entries are wrong (`-3/2 s + 5/3` for `-2/3 s + 5/3`, and `4/3 s^2` for `1/3 s^2` in the last matrix), while the following steps use the right values; slide 22 pairs the Bezout blocks the other way round from (12); Example 7.9 prints `(s+2)/s^2` for the `(1,2)` entry `(s+1)/s^2`; slide 38 writes `det U_22 = alpha det D` against `det D / det U_22 = alpha` one line above; slide 41 calls the degrees of `D_a` `c_j[D]`.
