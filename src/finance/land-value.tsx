'use client'

import type { Design } from '@/designs'
import { ExampleNote } from '@/editor/example-note'
import { useRegion } from '@/editor/plot-store'
import { useFeasibility } from '@/feasibility/feasibility-provider'
import { formatList, formatNumber } from '@/text/format'
import { t } from '@/text/messages'
import { Badge } from '@/ui/badge'
import { Button } from '@/ui/button'
import { Disclosure } from '@/ui/disclosure'
import { SubHeading } from '@/ui/section'
import { AskingPrice } from './asking-price-field'
import { hasLandValue, landValueText, missingLabels, noLandValueText, purchasePriceLabel, rangeText } from './figures'
import { ParameterInput } from './parameter-input'
import { SCALARS } from './parameters'
import { useFinance, type Finance, type Priced } from './use-finance'

function areaText({ area, region }: Finance) {
  if (!area || !region.local) return null
  const name = t(`area.${area.tier}`)
  if (!area.determined) return t('land.area-unknown', { area: name })
  return t('land.area', { area: name, km: formatNumber(area.distanceKm, 'km'), centre: region.local.areas.centre.name })
}

function Supported({ finance, priced, design }: { finance: Finance; priced: Priced; design: Design }) {
  const estimate = priced.estimateFor(design)
  const { landValue, landValuePerUnit } = estimate
  const { reference, exceeds } = priced.landCheckOf(estimate)
  const { currency, landUnit, landWarningFactor } = finance.region
  return (
    <div>
      {hasLandValue(landValue) ? (
        <>
          <p className="text-sm leading-snug font-medium">{t('land.headline', { range: landValueText(landValue, currency) })}</p>
          <p className="text-xs text-muted-foreground">{t('land.per-unit', { range: landValueText(landValuePerUnit, currency), unit: landUnit.name })}</p>
        </>
      ) : (
        <p className="text-sm leading-snug font-medium">{noLandValueText(landValue, currency)}</p>
      )}
      <p className="text-xs text-muted-foreground">{t('land.reference', { range: rangeText(reference, currency), unit: landUnit.name })}</p>
      {exceeds && <p className="mt-1 text-xs text-destructive">{t('land.above-reference', { factor: landWarningFactor.value })}</p>}
    </div>
  )
}

function NeedsPrices({ finance }: { finance: Finance }) {
  const region = useRegion()
  const missing = missingLabels(region, finance)
  return (
    <div role="note" className="flex flex-col gap-1 text-xs leading-relaxed">
      <p className="text-foreground">{t('money.needs-prices', { region: region.name, values: formatList(missing) })}</p>
      <p className="font-medium text-destructive">{t('money.missing', { count: missing.length })}</p>
    </div>
  )
}

function Examples({ finance }: { finance: Finance }) {
  if (finance.examples === 'none') return null
  if (finance.examples === 'applied') {
    return (
      <div className="flex flex-col gap-1 text-xs leading-relaxed text-muted-foreground">
        <p>{t('money.examples-applied')}</p>
        {finance.shellAndCoreOnly && <p className="font-medium text-foreground">{t('money.shell-and-core')}</p>}
      </div>
    )
  }
  return (
    <Button variant="outline" size="sm" className="self-start" onClick={finance.fillExamples}>
      {t('money.fill-examples')}
    </Button>
  )
}

const PRICE_SOURCE_PARAMETERS = [SCALARS.salePriceLow, SCALARS.salePrice, SCALARS.margin, SCALARS.landReferenceLow]

function PriceSources({ finance }: { finance: Finance }) {
  const { local } = finance.region
  if (!local) return null
  const sources = new Set([local.areas.source, ...PRICE_SOURCE_PARAMETERS.flatMap((parameter) => finance.sourceOf(parameter) ?? [])])
  return (
    <Disclosure label={t('assumptions.source')} tone="muted">
      <ul className="flex flex-col gap-2 pb-2 text-xs leading-relaxed text-muted-foreground">
        {[...sources].map((source) => (
          <li key={source}>{source}</li>
        ))}
      </ul>
    </Disclosure>
  )
}

export function LandValue() {
  const { design } = useFeasibility()
  const finance = useFinance()
  const region = useRegion()
  const { areaUnit, areaTerms } = region
  if (!design || !finance) return null
  const area = areaText(finance)
  return (
    <section aria-label={t('land.title')} className="flex flex-col gap-3">
      <header className="flex items-baseline justify-between gap-3">
        <SubHeading>{t('land.title')}</SubHeading>
        <Badge variant="outline">{t('money.estimated')}</Badge>
      </header>
      {area && <p className="text-xs text-muted-foreground">{area}</p>}
      <div className="flex flex-wrap gap-4">
        <ParameterInput finance={finance} parameter={SCALARS.salePrice} label={t('land.sale-price', { unit: t(`area-unit.${areaUnit}`), saleable: areaTerms.saleable })} />
        <ParameterInput finance={finance} parameter={SCALARS.margin} label={t('land.margin')} />
        {finance.purchasePrices.map((input) => (
          <ParameterInput key={input.id} finance={finance} parameter={input} label={purchasePriceLabel(input.id, region)} />
        ))}
      </div>
      {finance.purchasePrices.map((input) => {
        const source = finance.exampleSourceOf(input)
        return source && <ExampleNote key={input.id} source={source} />
      })}
      {finance.priced ? <Supported finance={finance} priced={finance.priced} design={design} /> : <NeedsPrices finance={finance} />}
      <Examples finance={finance} />
      <AskingPrice finance={finance} design={design} basisChoice />
      <p className="text-xs leading-relaxed text-muted-foreground">{t('land.indicative')}</p>
      <PriceSources finance={finance} />
    </section>
  )
}
