import type { ReactElement, ReactNode } from "react"

type VendorObject = {
  id: string
  name: string
  status: "approved" | "draft" | "needs-review"
}

type ProductVendorSectionPageLayoutProps = {
  sectionLabel: string
  leftRailSlot: ReactNode
  mainPanelSlot: ReactNode
  rightRailSlot?: ReactNode
}

declare function ProductVendorSectionPageLayout(
  props: ProductVendorSectionPageLayoutProps,
): ReactElement

declare function VendorObjectRail(props: {
  objects: VendorObject[]
  selectedObjectId: string
  onSelectObject: (id: string) => void
}): ReactElement

declare function VendorOfferPanel(props: {
  object: VendorObject
  onOpenOffer: (offerId: string) => void
}): ReactElement

declare function VendorHelpPanel(props: {
  bodySlot: ReactNode
  actionSlot: ReactNode
}): ReactElement

export function RuntimeSlotsAssemblyExample({
  objects,
  selectedObjectId,
  onSelectObject,
  onOpenOffer,
}: {
  objects: VendorObject[]
  selectedObjectId: string
  onSelectObject: (id: string) => void
  onOpenOffer: (offerId: string) => void
}) {
  const selectedObject =
    objects.find((object) => object.id === selectedObjectId) ?? objects[0]

  if (!selectedObject) {
    return (
      <ProductVendorSectionPageLayout
        sectionLabel="Places and experiences"
        leftRailSlot={<p>No objects are available.</p>}
        mainPanelSlot={<p>Select or create an object to continue.</p>}
      />
    )
  }

  return (
    <ProductVendorSectionPageLayout
      sectionLabel="Places and experiences"
      leftRailSlot={
        <VendorObjectRail
          objects={objects}
          selectedObjectId={selectedObject.id}
          onSelectObject={onSelectObject}
        />
      }
      mainPanelSlot={
        <VendorOfferPanel object={selectedObject} onOpenOffer={onOpenOffer} />
      }
      rightRailSlot={
        <VendorHelpPanel
          bodySlot={<p>Use approved objects before publishing offers.</p>}
          actionSlot={<button type="button">Review checklist</button>}
        />
      }
    />
  )
}
