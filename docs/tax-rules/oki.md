# OKI tax rules (Osobiste Konto Inwestycyjne)

**As of 24 December 2026.** Source: _Ustawa z dnia 3 lipca 2026 r. o osobistych kontach
inwestycyjnych_, Dz.U. 2026 poz. 1098, published 18 August 2026, in force from 1 January 2027
(Art. 46). ISAP lists the act as in force with no amending acts. All rules below come from the
official published text (Dziennik Ustaw PDF), read in full, not from summaries.

OKI money is not taxed on income. Instead, a yearly **asset-value tax** (_podatek od wartości
aktywów_) is charged on the average value held, above a tax-free allowance. For a PLN deposit or
savings account in an OKI, the tax for a year is:

```
average   = sum of end-of-day balances in the year / days the OKI was held in the year
taxable   = max(0, average − 25,000)            (savings allowance, shared by all your OKIs)
tax       = round_zł(round_zł(taxable) × rate)  (rate 0.85% in 2027)
```

The tax is self-assessed and paid by the account holder by 31 May of the following year. Two
consequences matter for Dukat: **a part-year account is not prorated** (the average is over the
days held, not over 365), and **a 12-month deposit that crosses 31 December is taxed in both
years**.

## Sources

| Source                                                                                     | Used for                                                     |
| ------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| [Dz.U. 2026 poz. 1098](https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20260001098) | The OKI act (all "Art." references below unless stated)      |
| [Dz.U. 2026 poz. 1569](https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20260001569) | Regulation: data in the institution's yearly report (OKI-IN) |
| [Dz.U. 2026 poz. 1578](https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20260001578) | Regulation: data in the taxpayer's return (OKI-ZR)           |
| [Dz.U. 2026 poz. 622](https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20260000622)  | Ordynacja podatkowa (tax code), consolidated text: rounding  |
| [Dz.U. 2026 poz. 592](https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20260000592)  | PIT act, as amended by Art. 32 of the OKI act                |

Text PDFs were fetched from `api.sejm.gov.pl/eli/acts/DU/2026/<pos>/text.pdf`. SHA-256 of the
OKI act PDF: `bd82036a69fbc3414980f13329bba204e092973f9c84580aa130b59951e960a3`.

Ordynacja podatkowa has been amended since the April 2026 consolidated text (poz. 825, 846, 875,
1154, 1206, 1542). Of these, only poz. 846 touches Art. 63, and only its § 3 (crediting payments
against arrears), so the rounding rule in § 1 below is unchanged.

## Deposits and savings accounts can be held in an OKI

An OKI can be a separate bank account at a domestic bank, and "bank account" explicitly includes
savings accounts and term deposit accounts.

- **Form.** _„OKI – osobiste konto inwestycyjne będące wyodrębnionym: a) rachunkiem bankowym
  w banku krajowym"_ (Art. 2(1)(12)(a)). A "bank krajowy" is a domestic bank under Prawo bankowe
  Art. 4(1)(1).
- **Account types.** _„rachunek bankowy – rachunek oszczędnościowy, rachunek
  oszczędnościowo-rozliczeniowy z wyłączeniem rachunku rodzinnego, oraz rachunek terminowych lokat
  oszczędnościowych"_ (Art. 2(1)(17)). So savings accounts, current accounts (except family
  accounts) and term deposits all qualify.
- **Asset.** Cash on such a bank account is an OKI asset (Art. 2(1)(1)(a)).
- **Who.** One natural person per OKI, aged 18 or over; no joint accounts. A person may have more
  than one OKI (Art. 3(1)–(3)).
- **Currency.** PLN or the currency of an EU, EEA or OECD state (Art. 14). Only **PLN** bank
  accounts get the 25,000 PLN allowance (Art. 26(1)(1)(a): _„prowadzonym w złotych"_). A foreign
  currency bank account, or a **structured deposit** (_lokata strukturyzowana_, Prawo bankowe
  Art. 4(1)(41)), can be held but gets no allowance at all.
- **Before signing**, the bank must ask about the investor's horizon and goal and say whether a
  bank account fits it (Art. 13(1)–(2)).
- **Costs and exit.** Only fees named in the agreement may be charged (Art. 18, Art. 5(1)(7)). The
  notice period is at most 30 days (Art. 5(1)(8)). The act places no lock-up or penalty on
  withdrawals: a withdrawal is _„wypłatę całości albo części środków pieniężnych z OKI"_
  (Art. 2(1)(26)).
- The act lets banks offer OKI; it does not oblige any bank to offer one, or to offer deposits
  inside one.

**Interest inside an OKI is outside PIT.** Art. 32 adds Art. 2(1)(10) to the PIT act: _„Przepisów
ustawy nie stosuje się do: […] przychodów (dochodów) osiągniętych z aktywów OKI"_. So the 19%
tax on interest does not apply inside an OKI; only the asset-value tax does. A loss does not
remove the asset-value tax (Art. 5(1)(3)(c)).

## Average yearly value

### Formula (Art. 23(1)–(2), Art. 24)

The tax base is the sum, over all the taxpayer's OKIs, of each OKI's average value (Art. 23(1)).
For one OKI:

> _„Średnią wartość aktywów OKI zgromadzonych na poszczególnym OKI stanowi suma dziennych wycen
> wartości aktywów OKI zgromadzonych na tym OKI w roku podatkowym powiększona o sumę wpłat
> dokonanych przez podatnika w roku podatkowym na to OKI i podzielona przez liczbę dni roku
> podatkowego, w którym podatnik posiadał to OKI."_ (Art. 23(2))

```
average(OKI, year) = ( Σ daily valuations in the year + adjusted contributions )
                     / number of days in the year on which the taxpayer held the OKI
```

- **Daily valuation** is taken every day of the tax year, as of the end of the day: _„każdego dnia
  roku podatkowego według stanu na koniec dnia"_ (Art. 24(1)). Weekends and holidays count.
- For a bank-account OKI the valuation is _„wysokość środków pieniężnych zapisanych na rachunku
  bankowym"_, the cash recorded on the account (Art. 24(2)(1)). Interest therefore raises the
  valuation from the day the bank credits it, not as it accrues (see open question 5).
- The carry-forward rule for days without a valuation (Art. 24(4)) applies only to listed
  securities and funds, not to bank accounts.

### Contributions only count for same-day in-and-out

The news report that "contributions" enter the formula is right about Art. 23(2), but Art. 23(4)
then removes most of them:

> _„Suma wpłat […] jest pomniejszana o wartość wpłat: 1) dokonanych w danym dniu – w przypadku gdy
> podatnik w tym dniu dokona wpłat i nie dokona wypłat, albo 2) w części stanowiącej różnicę
> między wartością wpłat i wypłat dokonanych w danym dniu – w przypadku gdy podatnik dokona w tym
> dniu wpłat, których wartość jest wyższa niż wartość wypłat dokonanych w tym dniu."_ (Art. 23(4))

Working this through day by day, the contributions that stay in the sum are:

```
adjusted contributions = Σ over days d of min(contributions on d, withdrawals on d)
```

A deposit that stays overnight is already in that day's end-of-day valuation, so it is not added
again. Only money paid in and taken out on the same day, which the end-of-day valuation misses, is
added. **For Dukat's one-deposit scenario the adjusted contributions are 0**, and the average is
simply the sum of end-of-day balances divided by days held. Interest credited by the bank is not a
contribution, because Art. 23(2) counts only _„wpłat dokonanych przez podatnika"_.

(Art. 23(5) drops contributions entirely for insurance, investment and pension fund OKIs where
same-day purchase and redemption is impossible. It does not apply to bank accounts.)

### Part-year accounts are not prorated

The divisor is the number of days **in the tax year on which the taxpayer held the OKI**, not 365.
An account opened on 1 October with 100,000 PLN has an average of 100,000 PLN for that year, the
same as an account holding 100,000 PLN all year, and pays the same tax (examples 5 and 6). The
allowance is not prorated either: Art. 26 states it per tax year with no reduction for part-years.

What counts is how long the **OKI** is held, not how long money sits in it. An OKI opened on
1 January that stays empty until a 1 October deposit is held 365 days, so the same 100,000 PLN
averages only 25,205.48 PLN (example 6). The act does not say whether the opening day and the
closing day count as days held (open question 1).

Because Art. 23(1) sums the averages of **each** OKI, moving cash from one OKI to a new one
mid-year makes both averages count in full (open question 3).

## Exemption: 25,000 PLN savings allowance inside a 100,000 PLN total

### Asset groups (Art. 26(1))

| Group                                   | Allowance per tax year | Examples relevant to Dukat                                                                                             |
| --------------------------------------- | ---------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| 1: savings assets (Art. 26(1)(1))       | 25,000 PLN             | PLN bank accounts other than structured deposits; retail treasury savings bonds; SRI-1 money-market funds; PLN T-bills |
| 2: listed / fund assets (Art. 26(1)(2)) | 100,000 PLN            | Funds with ≥70% qualified assets, PLN bonds, PLN shares                                                                |
| 3: everything else (no allowance)       | 0                      | Foreign-currency bank accounts, structured deposits                                                                    |

Group 1 for bank accounts: _„środków pieniężnych zgromadzonych na rachunku bankowym innym niż
rachunek lokaty strukturyzowanej […], prowadzonym w złotych"_ (Art. 26(1)(1)(a)).

Both allowances are per taxpayer across **all** their OKIs: _„łączną średnią wartość […]
zgromadzonych przez podatnika na wszystkich OKI posiadanych przez niego w roku podatkowym"_
(Art. 26(1)(1) and (2)).

The allowance deducts the first 25,000 PLN; it is not a threshold above which everything is
taxed. The return regulation confirms this: the base is the sum of averages _„po pomniejszeniu o
wysokość łącznych średnich wartości aktywów OKI zwolnionych"_ (Dz.U. 2026 poz. 1578, § 7(3)).

### Combined cap and order (Art. 26(2))

> _„Suma łącznych średnich wartości aktywów OKI zwolnionych […] nie może w roku podatkowym
> przekroczyć kwoty 100 000 zł, przy czym […] zwolnienie stosuje się w pierwszej kolejności do
> aktywów OKI, o których mowa w ust. 1 pkt 1, do wysokości określonej w tym przepisie, a w
> pozostałej części – do aktywów OKI, o których mowa w ust. 1 pkt 2."_

```
A1, A2, A3 = sum over all OKIs of the group 1, 2 and 3 averages
E1   = min(A1, 25,000)
E2   = min(A2, 100,000 − E1)
base = A1 + A2 + A3 − E1 − E2
```

So the claim "100,000 PLN combined, of which at most 25,000 PLN savings" is correct. Group 1
uses its allowance first, and group 2 gets what is left of the 100,000 PLN. With only deposits,
the 100,000 PLN cap never binds: the most a deposit-only saver can exempt is 25,000 PLN.

### One OKI holding several groups (Art. 26(3))

When one OKI at one institution holds assets from more than one group during the year, the
average is computed **separately per group** under Art. 23(2), and the adjusted contributions are
split between groups by each group's share of the daily valuations:

> _„wysokość sumy wpłat […] dzieli się w proporcji, jaka odpowiada stosunkowi sumy dziennych
> wycen wartości aktywów OKI należących do każdej z tych grup aktywów OKI, do sumy dziennych wycen
> wartości aktywów OKI zgromadzonych na danym OKI."_

```
C_g       = C × (Σ daily valuations of group g) / (Σ daily valuations of all groups on the OKI)
average_g = (Σ daily valuations of group g + C_g) / days the OKI was held
```

All groups share the same divisor, the days the OKI was held. The institution must report the
three group averages for each OKI (Art. 23(3), Art. 27(2)(3); poz. 1569 § 7(7)(d) and § 7(9)).
For a single PLN deposit, everything is in group 1 and Art. 26(3) does not change the result.

## Tax rate

| Tax year     | Rate                                                                                                                             | Article    |
| ------------ | -------------------------------------------------------------------------------------------------------------------------------- | ---------- |
| 2027         | **0.85%**: _„W okresie od dnia 1 stycznia 2027 r. do dnia 31 grudnia 2027 r. stawka […] wynosi 0,85 %"_                          | Art. 43    |
| 2028 onwards | 19% of the NBP reference rate in force on 31 October of the previous year, at least 0.1%, rounded **down** to two decimal places | Art. 25(1) |

> _„Stawka podatku […] wynosi 19 % wartości stopy referencyjnej Narodowego Banku Polskiego
> obowiązującej w dniu 31 października roku poprzedzającego rok podatkowy, niemniej niż 0,1 %,
> przy czym stawkę podatku […] zaokrągla się do dwóch miejsc po przecinku w dół."_ (Art. 25(1))

```
rate(year) = max(0.10%, floor_to_0.01%(0.19 × NBP reference rate on 31 Oct of year − 1))
```

The two decimal places are of the rate in percent (0.85 % has two). The minister announces each
year's rate in Monitor Polski by 30 November of the previous year (Art. 25(2)); Dukat should use
the announced figure once it exists. The 2028 rate depends on the NBP reference rate on
31 October 2027 and is not known yet.

Hypothetical reference rates, for tests:

| NBP reference rate | 0.19 × rate | OKI rate |
| ------------------ | ----------- | -------- |
| 6.80%              | 1.292%      | 1.29%    |
| 5.75%              | 1.0925%     | 1.09%    |
| 4.00%              | 0.76%       | 0.76%    |
| 0.50%              | 0.095%      | 0.10%    |
| 0.25%              | 0.0475%     | 0.10%    |

## Indexation of the allowances from 2030

Both allowance amounts and the 100,000 PLN cap rise every year by CPI for the first three
quarters of the previous year against the same period a year earlier, rounded **down** to full
100 PLN: _„kwotę zwolnienia zaokrągla się do pełnych 100 złotych w dół"_ (Art. 26(5)). Indexation
starts with tax year 2030 (Art. 44(1)); the minister announces the amounts by 30 November of the
previous year, first by 30 November 2029 (Art. 26(6), Art. 44(2)). For 2027, 2028 and 2029 the
amounts are 25,000 and 100,000 PLN.

## Rounding

The OKI act has no rounding rule for the base or the tax. The tax is state budget revenue
(Art. 30), so Ordynacja podatkowa applies (Ordynacja Art. 2 § 1(1)), and its Art. 63 § 1 rounds
both to whole złoty, half up:

> _„Podstawy opodatkowania, kwoty podatków […] zaokrągla się do pełnych złotych w ten sposób, że
> końcówki kwot wynoszące mniej niż 50 groszy pomija się, a końcówki kwot wynoszące 50 i więcej
> groszy podwyższa się do pełnych złotych"_

The exception in § 1a covers only PIT Art. 30a(1)(1)–(3) income, and § 2 only local fees, so
neither applies.

```
base_zł = round_half_up(A1 + A2 + A3 − E1 − E2, 0)
tax_zł  = round_half_up(base_zł × rate, 0)
```

Applying § 1 to the taxable base (after the allowance) follows the return regulation, which
calls that figure the base (poz. 1578 § 7(3)). Whether each OKI's average is also rounded, and to
what precision, is open (open question 2). A tax below 0.50 PLN rounds to 0.

## Filing and payment

The **taxpayer** pays; no institution withholds the tax.

| When                           | Who                  | What                                                                                   | Article                       |
| ------------------------------ | -------------------- | -------------------------------------------------------------------------------------- | ----------------------------- |
| By end of February of year + 1 | Each OKI institution | Sends the tax office an OKI-IN report with the averages per OKI and per group          | Art. 27(1)–(2)                |
| From 15 March of year + 1      | Tax administration   | Shows the reports and a prefilled return in the taxpayer's e-Urząd Skarbowy account    | Art. 28; KAS act Art. 35ca(3) |
| 15 March – 31 May of year + 1  | Taxpayer             | Files the OKI-ZR return, only through e-Urząd Skarbowy                                 | Art. 29(1)(1)                 |
| By 31 May of year + 1          | Taxpayer             | Pays the tax due: _„w terminie do dnia 31 maja roku następującego po roku podatkowym"_ | Art. 29(1)(2)                 |

A prefilled return that the taxpayer does not approve is accepted automatically when the filing
deadline passes, which counts as filing it (KAS act Art. 35ca(4)–(5), added by Art. 42). If tax
from an auto-accepted return is not paid, the tax office gives 7 days to pay, without late
interest for that window (KAS act Art. 35cc, added by Art. 42).

The act does not say the tax is paid out of the OKI; the taxpayer pays it like any other tax.
For Dukat, the tax for year Y is a cash outflow due by 31 May of year Y + 1.

## Worked examples

All examples are for 2027 (rate 0.85%) unless stated, a PLN deposit or savings account at a
domestic bank, no other OKI, and no same-day deposits and withdrawals (adjusted contributions = 0).
"Held all year" means the OKI is held on all 365 days of 2027. Amounts are PLN.

| #   | Scenario                                                                     | Days held | Σ end-of-day balances | Average       | Allowance | Base (rounded)     | Tax (rounded)     |
| --- | ---------------------------------------------------------------------------- | --------- | --------------------- | ------------- | --------- | ------------------ | ----------------- |
| 1   | Below: 20,000 held all year                                                  | 365       | 7,300,000             | 20,000.00     | 20,000.00 | 0                  | **0**             |
| 2   | At: 25,000 held all year                                                     | 365       | 9,125,000             | 25,000.00     | 25,000.00 | 0                  | **0**             |
| 3   | Above: 100,000 held all year, interest paid after year end                   | 365       | 36,500,000            | 100,000.00    | 25,000.00 | 75,000             | 637.50 → **638**  |
| 4   | Above, with interest: 40,000 from 1 Jan; bank credits 600 interest on 30 Jun | 365       | 14,711,000            | 40,304.109589 | 25,000.00 | 15,304.11 → 15,304 | 130.084 → **130** |
| 5   | Part year: OKI opened and 100,000 deposited 1 Oct (opening day counted)      | 92        | 9,200,000             | 100,000.00    | 25,000.00 | 75,000             | 637.50 → **638**  |
| 6   | Same deposit, but OKI opened empty on 1 Jan; 100,000 deposited 1 Oct         | 365       | 9,200,000             | 25,205.479452 | 25,000.00 | 205.48 → 205       | 1.7425 → **2**    |

Workings:

- **Example 4.** 1 Jan – 29 Jun is 180 days at 40,000 = 7,200,000. The interest is on the account
  at the end of 30 Jun, so 30 Jun – 31 Dec is 185 days at 40,600 = 7,511,000. Sum 14,711,000 /
  365 = 40,304.109589. Base 15,304.109589 rounds to 15,304. Tax 15,304 × 0.0085 = 130.084, rounds
  to 130.
- **Example 5** shows no proration: 92 days at 100,000 / 92 = 100,000, the same tax as a full year
  (example 3).
- **Example 6** differs from 5 only in when the OKI was opened.

### A 12-month deposit crossing 31 December is taxed twice

Example 7: OKI opened and 50,000 deposited on 1 July 2027 in a 12-month term deposit; balance
50,000 at the end of every day from 1 July 2027 to 30 June 2028; interest is credited and
everything withdrawn on 1 July 2028, which is left out here.

| Year | Days held                       | Average | Base   | Rate                            | Tax              | Due         |
| ---- | ------------------------------- | ------- | ------ | ------------------------------- | ---------------- | ----------- |
| 2027 | 184 (1 Jul – 31 Dec)            | 50,000  | 25,000 | 0.85%                           | 212.50 → **213** | 31 May 2028 |
| 2028 | 182 (1 Jan – 30 Jun, leap year) | 50,000  | 25,000 | 0.76% (hypothetical, NBP 4.00%) | **190**          | 31 May 2029 |

Total about 403 PLN, against 213 PLN for the same deposit held 1 January – 31 December 2027. The
2028 row assumes the OKI is closed after 30 June; the result does not depend on that because the
balance is the same on every day held. With Dukat's 12-month default, any start date other than
1 January produces two tax years.

### Group 1 and group 2 together (Art. 26(2))

Example 8: group 1 averages 40,000 (deposits), group 2 averages 90,000 (an equity fund), 2027.
E1 = min(40,000, 25,000) = 25,000. E2 = min(90,000, 100,000 − 25,000) = 75,000. Base = 130,000 −
100,000 = 30,000. Tax = 30,000 × 0.0085 = **255**.

### One OKI with two groups (Art. 26(3))

Example 9: one bank-account OKI held all of 2027 with a PLN savings balance of 20,000 (group 1) and
a EUR balance worth 10,000 PLN (group 3) every day. On one day the holder paid in and took out
3,000 PLN, so adjusted contributions C = 3,000. Daily-valuation sums: group 1 7,300,000, group 3
3,650,000, total 10,950,000.

- C1 = 3,000 × 7,300,000 / 10,950,000 = 2,000; C3 = 1,000.
- Group 1 average = (7,300,000 + 2,000) / 365 = 20,005.479452; fully exempt.
- Group 3 average = (3,650,000 + 1,000) / 365 = 10,002.739726; no allowance.
- Base = 10,002.74, rounds to 10,003. Tax = 10,003 × 0.0085 = 85.0255, rounds to **85**.

### Same-day in and out (Art. 23(4))

Example 10: an OKI held all of 2027 is empty at every day's end, but on one day the holder pays in
10,000 and withdraws 10,000. Adjusted contributions = min(10,000, 10,000) = 10,000. Average =
(0 + 10,000) / 365 = 27.40. Below the allowance, tax 0.

## Open questions

1. **Opening and closing day.** Art. 23(2) divides by days _„w którym podatnik posiadał to OKI"_
   but does not say whether the day the agreement is signed, or the day it ends, counts. This
   moves the average only when the balance differs on those days (for example, a closing day with
   end-of-day balance 0 would lower the average if counted). Examples 5 and 7 avoid the question.
   The OKI-IN regulation also lists _„liczbę dni w roku podatkowym"_ (poz. 1569 § 7(8)), which
   reads like 365/366 rather than days held; the act's wording governs, but the report form may
   show how institutions will count.
2. **Precision of intermediate values.** Ordynacja Art. 63 § 1 rounds the base and the tax to
   whole złoty. Neither the act nor the regulations say whether per-OKI or per-group averages are
   rounded first (to grosze or złoty) before the allowance is applied. The effect is under 1 PLN of
   base, so at most a few grosze of tax before final rounding, but it can flip a tax that ends in
   about 0.50 PLN.
3. **Several OKIs in sequence.** Art. 23(1) sums the averages of all OKIs held in the year, each
   divided by its own days held. Read literally, 100,000 PLN held in OKI A from January to June and
   then in OKI B from July to December gives a base of 200,000 PLN before the allowance. Nothing in
   the act prevents this result; whether it is intended, or will be read otherwise, is unclear.
   Transfer payments between OKIs (Art. 2(1)(27)) cover only listed securities, not cash.
4. **Allowance shared with other OKI holdings.** The 25,000 PLN allowance covers all the person's
   group 1 assets in all OKIs, including treasury savings bonds and SRI-1 funds. Dukat cannot see
   these; it has to assume the deposit is the only OKI holding, or ask.
5. **Interest on a term deposit before maturity.** The valuation is cash _„zapisanych na rachunku
   bankowym"_ (Art. 24(2)(1)). This reads as credited interest only, so accrued but unpaid interest
   on a term deposit does not count until the bank credits it. The act does not address accrued
   interest directly.
6. **Indexation mechanics from 2030.** Art. 26(5) does not say whether each year's increase applies
   to the previous rounded amount or to an unrounded running figure, or what happens if the CPI
   index is below 100 (the text says only _„podwyższane"_, raised).
7. **Rate rounding.** Art. 25(1) rounds down to _„dwóch miejsc po przecinku"_. This document reads
   it as two decimals of the rate in percent, matching how Art. 43 writes 0.85 %. Rounding the rate
   as a fraction would give 0.00 and cannot be meant.
