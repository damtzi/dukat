# Belka, IKE and IKZE tax rules

**As of 24 December 2026, for deposits and withdrawals in 2027.** Every rule below was checked against the consolidated acts and the Monitor Polski announcements listed in [Sources](#sources), including amendments already published that take effect on 1 January 2027. Re-check before each new tax year: the limits change every year and the PIT act is amended several times a year.

This file is the source for the calculator's data and tests. It covers one deposit of PLN into a bank deposit (lokata) or savings account, held with no wrapper, in an IKE, or in an IKZE. OKI is documented separately.

## Summary

| Rule                              | Value                                                                                                   | Source                                                              |
| --------------------------------- | ------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| Belka rate on deposit interest    | 19% of gross interest, no costs deducted                                                                | PIT art. 30a ust. 1 pkt 3, ust. 6                                   |
| When Belka is taken               | By the bank, each time interest is paid out or credited (capitalized)                                   | PIT art. 11 ust. 1, art. 41 ust. 4                                  |
| Belka rounding                    | Base and tax each rounded **up** to the full grosz                                                      | Ordynacja art. 63 § 1a                                              |
| IKE limit 2027                    | 30 099 zł                                                                                               | M.P. 2026 poz. 1081                                                 |
| IKZE limit 2027                   | 12 039,60 zł                                                                                            | M.P. 2026 poz. 1062, pkt 1                                          |
| IKZE limit 2027, self-employed    | 18 059,40 zł                                                                                            | M.P. 2026 poz. 1062, pkt 2                                          |
| IKE qualifying withdrawal         | Age 60, or 55 with pension rights; and contributions in 5 calendar years or > half paid 5+ years before | IKE/IKZE act art. 34 ust. 1 pkt 1                                   |
| IKE qualifying withdrawal tax     | 0%                                                                                                      | PIT art. 21 ust. 1 pkt 58a                                          |
| IKE early withdrawal (zwrot)      | 19% of gain; partial early withdrawal allowed                                                           | PIT art. 30a ust. 1 pkt 10, ust. 8–8c; IKE/IKZE act art. 2 pkt 15a  |
| IKE early withdrawal rounding     | Base and tax each rounded to whole złoty (half up)                                                      | Ordynacja art. 63 § 1                                               |
| IKZE qualifying withdrawal        | Age 65 and contributions in at least 5 calendar years                                                   | IKE/IKZE act art. 34a ust. 1 pkt 1                                  |
| IKZE qualifying withdrawal tax    | 10% of the whole payout, rounded to whole złoty                                                         | PIT art. 30 ust. 1 pkt 14, ust. 3; Ordynacja art. 63 § 1            |
| IKZE early withdrawal (zwrot)     | Whole amount is income at the tax scale (12% / 32%); only full withdrawal allowed                       | PIT art. 20 ust. 1, art. 27 ust. 1; IKE/IKZE act art. 2 pkt 15, 15a |
| Who can deduct IKZE contributions | Tax scale, 19% liniowy, and ryczałt od przychodów ewidencjonowanych                                     | PIT art. 26 ust. 1 pkt 2b, art. 30c ust. 2 pkt 3; ryczałt art. 11   |

The rules from earlier, secondary-source research hold, with these corrections and additions:

- **Belka rounds up to the grosz, not half-up and not to whole złoty.** Even 0,01 zł of interest pays 0,01 zł of tax.
- **Early IKE and qualifying IKZE withdrawals round to whole złoty**, because the grosz rule in Ordynacja art. 63 § 1a covers only PIT art. 30a ust. 1 pkt 1–3.
- **A single IKZE deposit can never meet the IKZE condition on its own**, because it needs contributions in at least 5 calendar years. A single IKE deposit can qualify through the "more than half paid at least 5 years earlier" condition.
- **Ryczałt taxpayers can deduct IKZE contributions**, from revenue. The ryczałt act says so directly, and the Ministry of Finance says the same.

## Belka on deposits and savings accounts

### Rate and base

The bank withholds 19% of gross interest. Nothing is deducted from the interest first.

> „Od uzyskanych dochodów (przychodów) pobiera się 19 % zryczałtowany podatek dochodowy […]: 3) z odsetek lub innych przychodów od środków pieniężnych zgromadzonych na rachunku podatnika lub w innych formach oszczędzania […]”
> — PIT art. 30a ust. 1 pkt 3

> „Zryczałtowany podatek, o którym mowa w ust. 1 pkt 1, 2, 3–5, 6, 8 i 9, pobiera się bez pomniejszania przychodu o koszty uzyskania […]”
> — PIT art. 30a ust. 6

From 1 January 2027 the wording of pkt 3 changes to „na rachunku bankowym" and adds statutory valorization (Dz.U. 2026 poz. 1585, art. 1 pkt 13 lit. a). The rate, the base and the point number stay the same, so nothing below changes.

### Tax is taken each time interest is paid or capitalized

Income arises when money is received or „postawione do dyspozycji" (PIT art. 11 ust. 1). The bank, as payer, must withhold the tax from interest it pays out or places at the saver's disposal:

> „Płatnicy […] są obowiązani pobierać zryczałtowany podatek dochodowy od dokonywanych wypłat (świadczeń) lub stawianych do dyspozycji podatnika pieniędzy lub wartości pieniężnych z tytułów określonych w […] art. 30a ust. 1 pkt 1–11 […]”
> — PIT art. 41 ust. 4

The bank pays the tax over by the 20th of the following month (PIT art. 42 ust. 1). The saver files nothing.

The acts do not use the word "capitalization". The rule that each capitalization is a separate taxable event comes from the tax authority's reading of art. 11 and art. 41: an individual interpretation of 20 September 2010 (ILPB2/415-769/10-2/JK) states that the provisions „nakładają na banki obowiązek naliczania 19% zryczałtowanego podatku dochodowego m. in. od odsetek od lokat terminowych dopisanych do rachunku podatnika". The 2012 rounding change below was made to stop deposits that capitalized daily so each day's tax rounded to 0 zł, which only works if each capitalization is taxed separately. Treat it as settled practice, not as statutory text.

**Formula.** For each interest posting `i` (gross interest as credited by the bank, in grosze):

```text
tax_i = ceil_to_grosz(0.19 × ceil_to_grosz(interest_i))
net_i = interest_i − tax_i
```

With capitalization, `net_i` is added to the balance and the next interest is computed on the new balance.

### Rounding: up to the full grosz

> „§ 1a. Podstawy opodatkowania, o których mowa w art. 30a ust. 1 pkt 1–3 ustawy z dnia 26 lipca 1991 r. o podatku dochodowym od osób fizycznych, oraz kwoty podatków od nich pobierane zaokrągla się do pełnych groszy w górę."
> — Ordynacja podatkowa art. 63 § 1a

This paragraph was added by art. 4 of the act of 22 December 2011 (Dz.U. 2011 nr 291 poz. 1707) and has applied since 31 March 2012. Before that, the general whole-złoty rule applied, and interest below 2,50 zł per posting was taxed at 0 zł. No amendment published by 24 December 2026 changes § 1a; Dz.U. 2026 poz. 846 rewrites only § 3.

Consequences for the calculator:

- The base is the interest the bank credits. Banks credit whole grosze, so rounding the base up normally changes nothing.
- The tax is always rounded up, so every posting with interest of at least 0,01 zł pays at least 0,01 zł of tax.
- On small, frequent postings the effective rate is above 19%. A monthly posting of 0,06 zł pays 0,02 zł, which is 33%.

## IKE and IKZE contribution limits for 2027

| Account               | Limit 2027   | Multiple of forecast average monthly wage | Source                                                              |
| --------------------- | ------------ | ----------------------------------------- | ------------------------------------------------------------------- |
| IKE                   | 30 099 zł    | 3×                                        | M.P. 2026 poz. 1081 (announced 3 Nov 2026); IKE/IKZE act art. 13    |
| IKZE                  | 12 039,60 zł | 1,2×                                      | M.P. 2026 poz. 1062 pkt 1 (announced 30 Oct 2026); art. 13a ust. 1  |
| IKZE, self-employed\* | 18 059,40 zł | 1,8×                                      | M.P. 2026 poz. 1062 pkt 2 (announced 30 Oct 2026); art. 13a ust. 1a |

\* „osoba prowadząca pozarolniczą działalność, w rozumieniu art. 8 ust. 6 ustawy […] o systemie ubezpieczeń społecznych" (art. 13a ust. 1a). This test does not depend on how the person is taxed: a business owner on ryczałt or liniowy gets the higher limit.

> „[…] wysokość kwoty wpłat dokonywanych na indywidualne konto emerytalne w roku 2027 wynosi 30 099 zł."
> — M.P. 2026 poz. 1081

> „1) wysokość kwoty wpłat na indywidualne konto zabezpieczenia emerytalnego, o której mowa w art. 13a ust. 1 […], w roku 2027 wynosi 12 039,60 zł; 2) […] o której mowa w art. 13a ust. 1a […], w roku 2027 wynosi 18 059,40 zł."
> — M.P. 2026 poz. 1062

Rules around the limit:

- The limit applies to contributions made in a calendar year (art. 13 ust. 1, art. 13a ust. 1). A deposit above the limit is returned as the contract specifies (art. 13 ust. 5, art. 13a ust. 5). The calculator should cap a single deposit at the limit.
- The IKZE deduction is capped at the same limit (PIT art. 26 ust. 1 pkt 2b: „do wysokości określonej w przepisach o indywidualnych kontach zabezpieczenia emerytalnego").
- A minor may contribute only in a year with employment income, and only up to that income (art. 3 ust. 2, art. 13 ust. 7, art. 13a ust. 7).
- The tax benefits apply only with one IKE and one IKZE (art. 4). Savings on a second IKE are taxed at 75% of the gain (PIT art. 30 ust. 1 pkt 7a).

## IKE

### Qualifying withdrawal (wypłata): 0% tax

> „Wypłata środków zgromadzonych na IKE następuje wyłącznie: 1) na wniosek oszczędzającego po osiągnięciu przez niego wieku 60 lat lub nabyciu uprawnień emerytalnych i ukończeniu 55 roku życia oraz spełnieniu warunku: a) dokonywania wpłat na IKE co najmniej w 5 dowolnych latach kalendarzowych albo b) dokonania ponad połowy wartości wpłat niepóźniej niż na 5 lat przed dniem złożenia przez oszczędzającego wniosku o dokonanie wypłaty"
> — IKE/IKZE act art. 34 ust. 1 pkt 1

Conditions, all of which the calculator needs:

1. **Age**: at least 60, or at least 55 with a granted pension right (the institution needs the pension decision, art. 22 ust. 2).
2. **Contributions**, one of:
   - (a) contributions in at least 5 calendar years, which need not be consecutive, or
   - (b) more than half of the value of all contributions paid at least 5 years before the day of the withdrawal request.

For one deposit, (a) is never met but (b) is: the single deposit is 100% of contributions, so it qualifies once the request is made at least 5 years after the deposit date. With the default 12-month period, the IKE withdrawal is always early.

The gain is exempt:

> „Wolne od podatku dochodowego są: […] 58a) dochody z tytułu oszczędzania na indywidualnym koncie emerytalnym […] uzyskane w związku z: a) gromadzeniem i wypłatą środków przez oszczędzającego, […]"
> — PIT art. 21 ust. 1 pkt 58a

Interest credited inside an IKE is covered by the same exemption („gromadzeniem"), so no Belka is taken on postings inside the account. The exemption does not apply if the saver has more than one IKE.

### Early withdrawal (zwrot or częściowy zwrot): 19% of the gain

Withdrawing before the conditions are met is a „zwrot" (whole account) or „częściowy zwrot" (part of it). Both are allowed for IKE:

> „15a) częściowy zwrot – wycofanie części środków zgromadzonych na IKE, jeżeli nie zachodzą przesłanki do wypłaty bądź wypłaty transferowej"
> — IKE/IKZE act art. 2 pkt 15a

The gain is taxed at 19% and the institution withholds it (PIT art. 30a ust. 1 pkt 10, art. 41 ust. 4):

> „8. Dochodem, o którym mowa w ust. 1 pkt 10, jest różnica między kwotą stanowiącą wartość środków zgromadzonych na indywidualnym koncie emerytalnym a sumą wpłat na indywidualne konto emerytalne."
> — PIT art. 30a ust. 8

For a partial withdrawal, the cost is the withdrawn amount times contributions ÷ account value:

> „8b. W przypadku częściowego zwrotu dochodem jest kwota zwrotu pomniejszona o koszty przypadające na ten zwrot. Za koszt […] uważa się iloczyn kwoty zwrotu i wskaźnika stanowiącego udział sumy wpłat na indywidualne konto emerytalne do wartości środków zgromadzonych na tym koncie."
> — PIT art. 30a ust. 8b

A later full withdrawal subtracts the costs already used (art. 30a ust. 8a), and a later partial withdrawal uses the current account value (ust. 8c). Losses from other investments cannot reduce this income (ust. 8d). The account is closed on a full zwrot; a partial zwrot is paid within 30 days (IKE/IKZE act art. 37 ust. 11).

**Formulas.**

```text
full zwrot:     income = value − contributions
partial zwrot:  cost = amount × contributions ÷ value;  income = amount − cost
then:           base = round_zl(income);  tax = round_zl(0.19 × base)
```

`round_zl` is the whole-złoty rule in the next section.

### Rounding of early-withdrawal tax: whole złoty

Ordynacja art. 63 § 1a covers only PIT art. 30a ust. 1 pkt 1–3. An early IKE withdrawal is pkt 10, so the general rule applies to both the base and the tax:

> „§ 1. Podstawy opodatkowania, kwoty podatków […] zaokrągla się do pełnych złotych w ten sposób, że końcówki kwot wynoszące mniej niż 50 groszy pomija się, a końcówki kwot wynoszące 50 i więcej groszy podwyższa się do pełnych złotych, z zastrzeżeniem § 1a i 2."
> — Ordynacja podatkowa art. 63 § 1

This is a literal reading of the acts. What institutions do in practice was not checked (see [Open questions](#open-questions)).

## IKZE

### Qualifying withdrawal (wypłata): 10% of the whole payout

> „Wypłata środków zgromadzonych na IKZE następuje wyłącznie: 1) na wniosek oszczędzającego, po osiągnięciu przez niego wieku 65 lat oraz pod warunkiem dokonywania wpłat na IKZE co najmniej w 5 latach kalendarzowych"
> — IKE/IKZE act art. 34a ust. 1 pkt 1

Both conditions must hold: age 65 **and** contributions in at least 5 calendar years. There is no "half paid 5 years earlier" alternative, so a single deposit never qualifies by itself. To show the qualifying IKZE result, the calculator must assume the user also contributed in at least 4 other calendar years.

The tax is 10% of the whole payout, contributions included, with no costs deducted:

> „14) od kwoty wypłat z indywidualnego konta zabezpieczenia emerytalnego […] – w wysokości 10 % przychodu"
> — PIT art. 30 ust. 1 pkt 14

> „3. Zryczałtowany podatek, o którym mowa w ust. 1 pkt 2, 4–4b, 5a oraz 13–17, pobiera się bez pomniejszania przychodu o koszty uzyskania."
> — PIT art. 30 ust. 3

The institution withholds it (PIT art. 41 ust. 4 lists art. 30 ust. 1 pkt 13–17). Art. 30 is outside Ordynacja art. 63 § 1a, so the base and the tax round to whole złoty under § 1:

```text
base = round_zl(payout);  tax = round_zl(0.10 × base);  net = payout − tax
```

### Early withdrawal (zwrot): whole amount taxed at the scale, full withdrawal only

The IKE/IKZE act defines „zwrot" as withdrawing **all** of the money in an IKE or IKZE (art. 2 pkt 15), and „częściowy zwrot" only for IKE (art. 2 pkt 15a, art. 37 ust. 1a). A partial early withdrawal from IKZE is therefore not possible.

The whole amount returned is income „z innych źródeł":

> „Za przychody z innych źródeł […] uważa się w szczególności: […] kwoty uzyskane z tytułu zwrotu z indywidualnego konta zabezpieczenia emerytalnego […]"
> — PIT art. 20 ust. 1

It is added to the saver's other scale income and taxed in the annual return under PIT art. 27 ust. 1: 12% up to 120 000 zł minus a 3 600 zł tax-reducing amount, and 10 800 zł + 32% above 120 000 zł. The institution does not withhold tax; it sends an information return (PIT art. 42a ust. 1). This applies even if the saver's business is taxed liniowy or ryczałt: art. 20 income is always taxed at the scale.

**Formula.** The extra tax depends on the user's other scale income, so the calculator needs it (or a marginal rate) as input:

```text
extra_tax = scale_tax(round_zl(other_income + zwrot)) − scale_tax(round_zl(other_income))
scale_tax(x) = round_zl(max(0, x ≤ 120 000 ? 0.12x − 3 600 : 10 800 + 0.32(x − 120 000)))
```

This ignores other deductions and reliefs in the return.

### Interest inside the IKZE

PIT has an explicit exemption for gains inside an IKE (art. 21 ust. 1 pkt 58a) but **no equivalent provision for IKZE was found**. Every institution and secondary source checked says no Belka is taken inside an IKZE, and the design of art. 20 ust. 1 and art. 30 ust. 1 pkt 14, which tax the whole payout, assumes it. The calculator can assume no Belka inside IKZE, but the statutory basis is unconfirmed (see [Open questions](#open-questions)).

### Who can deduct IKZE contributions

| How the income is taxed                       | Deduct IKZE? | From                                            | Source                        |
| --------------------------------------------- | ------------ | ----------------------------------------------- | ----------------------------- |
| Tax scale (12% / 32%)                         | Yes          | Income (dochód)                                 | PIT art. 26 ust. 1 pkt 2b     |
| 19% liniowy (business)                        | Yes          | Business income                                 | PIT art. 30c ust. 2 pkt 3     |
| Ryczałt od przychodów ewidencjonowanych       | Yes          | Revenue (przychód) taxed at the ryczałt rate(s) | Ryczałt act art. 11 ust. 1    |
| Others (karta podatkowa, IP Box, tonnage tax) | Not checked  |                                                 | Out of scope for this release |

The ryczałt act settles the disagreement between secondary sources:

> „1. Podatnik uzyskujący przychody wymienione w art. 6 ust. 1, 1a i 1d, opłacający ryczałt od przychodów ewidencjonowanych, może odliczyć od przychodów […] wydatki określone w art. 26 ust. 1 pkt 2, 2a, 2b, 2c, 5–6a i 9 […] ustawy o podatku dochodowym, jeżeli nie zostały odliczone od dochodu lub nie zostały zaliczone do kosztów uzyskania przychodów na podstawie przepisów ustawy o podatku dochodowym."
> — Ryczałt act art. 11 ust. 1 (Dz.U. 2025 poz. 843)

From 1 January 2027 the list becomes „art. 26 ust. 1 pkt 2, 2a, 2b, 2c, 5, 6 i 9" (Dz.U. 2026 poz. 1541, art. 3 pkt 1). Point 2b, the IKZE deduction, stays. The Ministry of Finance page "Ulga na IKZE PIT" lists the same three groups and the returns PIT-28, PIT-36, PIT-37 and PIT-36L. PIT art. 30c ust. 3 pkt 3 also forbids deducting the same contribution twice, under both ryczałt and PIT.

Other conditions:

- The deduction is made only in the annual return, not in monthly advances (PIT art. 26 ust. 6g, art. 30c ust. 3b).
- A ryczałt taxpayer with revenue at several rates splits the deduction in proportion to the revenue at each rate (ryczałt act art. 11 ust. 3).
- The deduction is worth something only if there is tax to reduce: on the scale, income up to 30 000 zł pays no tax.

**Formula** (tax saved in the year of the contribution):

```text
scale:    saved = scale_tax(income) − scale_tax(income − contribution)
liniowy:  saved ≈ 0.19 × contribution            (whole-złoty rounding of base and tax)
ryczałt:  saved ≈ ryczałt_rate × contribution    (whole-złoty rounding of base and tax)
```

`contribution` is capped at the year's IKZE limit and at the income or revenue it is deducted from.

## Worked examples

All amounts were calculated by hand; a scratch script only checked the arithmetic. `round_zl` drops fractions below 50 gr and rounds 50 gr or more up to the next złoty.

### Belka

| #   | Gross interest per posting | 19% × interest | Tax (up to grosz) | Net      | What it tests                                       |
| --- | -------------------------- | -------------- | ----------------- | -------- | --------------------------------------------------- |
| B1  | 600,00                     | 114,0000       | 114,00            | 486,00   | Exact amount, no rounding                           |
| B2  | 100,01                     | 19,0019        | **19,01**         | 81,00    | Rounds up; half-up would give 19,00                 |
| B3  | 123,45                     | 23,4555        | 23,46             | 99,99    | Rounds up and half-up agree                         |
| B4  | 0,01                       | 0,0019         | **0,01**          | **0,00** | Smallest posting loses all its interest             |
| B5  | 0,06                       | 0,0114         | 0,02              | 0,04     | Effective rate 33%                                  |
| B6  | 5,27                       | 1,0013         | **1,01**          | 4,26     | A tiny fraction still rounds up; half-up gives 1,00 |

B1 is a 10 000 zł, 12-month deposit at 6% a year with interest paid at maturity: the user gets 10 486,00 zł.

**B7: monthly capitalization.** 10 000 zł in a savings account at 5% a year, interest credited monthly at rate ÷ 12. The bank's own interest formula and its rounding of gross interest are contractual, not tax law; this example assumes the bank rounds gross interest half-up to the grosz.

| Month | Balance before | Gross interest (exact) | Credited | Tax (19%, up) | Net added | Balance after |
| ----- | -------------- | ---------------------- | -------- | ------------- | --------- | ------------- |
| 1     | 10 000,00      | 41,6667                | 41,67    | 7,9173 → 7,92 | 33,75     | 10 033,75     |
| 2     | 10 033,75      | 41,8073                | 41,81    | 7,9439 → 7,95 | 33,86     | 10 067,61     |
| 3     | 10 067,61      | 41,9484                | 41,95    | 7,9705 → 7,98 | 33,97     | 10 101,58     |

### IKE early withdrawal

| #   | Account value | Contributions | Income (gain) | Base (zł) | 19% × base | Tax (zł) | Paid out  | What it tests                                          |
| --- | ------------- | ------------- | ------------- | --------- | ---------- | -------- | --------- | ------------------------------------------------------ |
| I1  | 10 600,00     | 10 000,00     | 600,00        | 600       | 114,00     | 114      | 10 486,00 | Same result as no wrapper when interest is at the end  |
| I2  | 10 612,49     | 10 000,00     | 612,49        | **612**   | 116,28     | **116**  | 10 496,49 | Whole-złoty rounding; grosz rounding would give 116,38 |
| I3  | 10 002,49     | 10 000,00     | 2,49          | 2         | 0,38       | **0**    | 10 002,49 | Gain under 2,50 zł pays no tax                         |
| I4  | 10 002,50     | 10 000,00     | 2,50          | **3**     | 0,57       | **1**    | 10 001,50 | 50 gr rounds up, for both base and tax                 |

**I5: partial then full withdrawal.** Contributions 10 000,00 zł, account value 10 600,00 zł. The saver withdraws 5 000,00 zł, then the remaining 5 600,00 zł.

1. Partial: cost = 5 000,00 × 10 000,00 ÷ 10 600,00 = 4 716,981… ≈ 4 716,98. Income = 283,02 → base 283 → 19% = 53,77 → tax **54**.
2. Full, later, with no further growth: income = 5 600,00 − (10 000,00 − 4 716,98) = 316,98 → base 317 → 19% = 60,23 → tax **60**.
3. Total tax 114, the same as I1. How to round the cost in step 1 is not stated in the act (see [Open questions](#open-questions)).

**I6: qualifying date for one deposit.** One deposit on 15 January 2027 by a saver aged 60 or more. A request on 15 January 2032 meets condition (b); a request on 14 January 2032 does not, and is an early withdrawal. This assumes the usual calendar counting of years (see [Open questions](#open-questions)).

### IKZE

**Qualifying withdrawal**, 10% of the whole payout:

| #   | Payout    | Base (zł)  | 10% × base | Tax (zł)  | Net      | What it tests              |
| --- | --------- | ---------- | ---------- | --------- | -------- | -------------------------- |
| Z1  | 10 600,00 | 10 600     | 1 060,00   | 1 060     | 9 540,00 | Exact amount               |
| Z2  | 10 612,49 | **10 612** | 1 061,20   | **1 061** | 9 551,49 | Base rounds down           |
| Z3  | 10 614,50 | **10 615** | 1 061,50   | **1 062** | 9 552,50 | Both base and tax round up |

**Early withdrawal (zwrot) of 10 600 zł**, added to the user's other scale income:

| #   | Other income | Tax before | Tax after (income + 10 600)    | Extra tax | What it tests          |
| --- | ------------ | ---------- | ------------------------------ | --------- | ---------------------- |
| Z4  | 80 000       | 6 000      | 0,12 × 90 600 − 3 600 = 7 272  | 1 272     | Stays in the 12% band  |
| Z5  | 115 000      | 10 200     | 10 800 + 0,32 × 5 600 = 12 592 | 2 392     | Crosses 120 000 zł     |
| Z6  | 25 000       | 0          | 0,12 × 35 600 − 3 600 = 672    | 672       | Starts below 30 000 zł |

**Deduction of a 10 000 zł contribution:**

| #   | Taxation                      | Calculation                                              | Tax saved |
| --- | ----------------------------- | -------------------------------------------------------- | --------- |
| Z7  | Scale, income 80 000          | 6 000 − (0,12 × 70 000 − 3 600 = 4 800)                  | 1 200     |
| Z8  | Scale, income 150 000         | 20 400 − 17 200                                          | 3 200     |
| Z9  | Scale, income 25 000          | 0 − 0                                                    | 0         |
| Z10 | Liniowy 19%                   | 0,19 × 10 000                                            | 1 900     |
| Z11 | Ryczałt 12%, one rate         | 0,12 × 10 000                                            | 1 200     |
| Z12 | Employee, contribution 15 000 | Capped at 12 039,60; at 12%: 0,12 × 12 039,60 = 1 444,75 | ≈ 1 445   |

In Z8, tax before is 10 800 + 0,32 × 30 000 = 20 400 and after is 10 800 + 0,32 × 20 000 = 17 200. In Z12 the excess of 2 960,40 zł is returned by the institution and earns nothing in the IKZE.

## Open questions

1. **Bank rounding of gross interest.** Tax law starts from the interest the bank credits. How the bank computes it (actual/365, actual/360, rate ÷ 12) and how it rounds to the grosz are set in each bank's terms. The calculator needs one documented convention; it is not a tax rule.
2. **Rounding in practice for early IKE and qualifying IKZE withdrawals.** The acts point to whole-złoty rounding (Ordynacja art. 63 § 1), and no provision or interpretation says otherwise. What institutions actually withhold was not checked. The difference is under 1 zł per withdrawal.
3. **Rounding the cost of a partial IKE withdrawal.** PIT art. 30a ust. 8b gives the formula but not the rounding of the intermediate cost. Only the final base and tax are rounded by Ordynacja art. 63 § 1. Example I5 rounds the cost to the grosz half-up as an assumption.
4. **No Belka inside an IKZE has no explicit statutory exemption.** IKE has PIT art. 21 ust. 1 pkt 58a; nothing equivalent was found for IKZE. Practice and every secondary source agree no Belka is taken. A tax interpretation or the Ministry's position would settle it.
5. **Counting the 5 years for IKE condition (b).** The act says „niepóźniej niż na 5 lat przed dniem złożenia […] wniosku" and does not define the counting. Example I6 uses the same calendar day 5 years later.
6. **IKZE withdrawn in instalments.** Each instalment is a payout under PIT art. 30 ust. 1 pkt 14 and presumably rounded separately. Out of scope for this release, which withdraws everything at once.
7. **IKZE deduction for other tax forms** (karta podatkowa, IP Box, tonnage tax) was not checked. The deduction also interacts with the health contribution for business owners, which this document does not cover.

## Sources

All acts are the consolidated texts (teksty jednolite) published in Dziennik Ustaw, read from the Sejm's ELI API (`https://api.sejm.gov.pl/eli/acts/{DU|MP}/{year}/{position}/text.pdf`), with every amendment published up to 24 December 2026 checked for changes to the articles cited.

| Short name          | Act                                                                                                                             | Text used                                                                                      |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| PIT                 | Ustawa z dnia 26 lipca 1991 r. o podatku dochodowym od osób fizycznych                                                          | Dz.U. 2026 poz. 592, plus Dz.U. 2026 poz. 1585 (from 1 Jan 2027) and poz. 1541                 |
| Ordynacja podatkowa | Ustawa z dnia 29 sierpnia 1997 r. – Ordynacja podatkowa                                                                         | Dz.U. 2026 poz. 622; § 1a added by Dz.U. 2011 nr 291 poz. 1707, art. 4                         |
| IKE/IKZE act        | Ustawa z dnia 20 kwietnia 2004 r. o indywidualnych kontach emerytalnych oraz indywidualnych kontach zabezpieczenia emerytalnego | Dz.U. 2026 poz. 91; no later amendments                                                        |
| Ryczałt act         | Ustawa z dnia 20 listopada 1998 r. o zryczałtowanym podatku dochodowym od niektórych przychodów osiąganych przez osoby fizyczne | Dz.U. 2025 poz. 843, plus Dz.U. 2026 poz. 1541 (from 1 Jan 2027)                               |
| IKE limit 2027      | Obwieszczenie MRPiPS z dnia 30 października 2026 r. w sprawie wysokości kwoty wpłat dokonywanych na IKE w roku 2027             | M.P. 2026 poz. 1081                                                                            |
| IKZE limits 2027    | Obwieszczenie MRPiPS z dnia 27 października 2026 r. w sprawie wysokości kwoty wpłat na IKZE w roku 2027                         | M.P. 2026 poz. 1062                                                                            |
| Capitalization      | Interpretacja indywidualna Dyrektora Izby Skarbowej w Poznaniu z 20 września 2010 r., ILPB2/415-769/10-2/JK                     | [eureka.mf.gov.pl/informacje/podglad/99868](https://eureka.mf.gov.pl/informacje/podglad/99868) |
| MF guidance on IKZE | Ministerstwo Finansów, "Ulga na IKZE PIT"                                                                                       | [podatki.gov.pl](https://www.podatki.gov.pl/ulgi-i-odliczenia/ulga-na-ikze-pit)                |

The 2010 interpretation predates Ordynacja art. 63 § 1a, so it is cited only for taxing each capitalization, not for rounding.
