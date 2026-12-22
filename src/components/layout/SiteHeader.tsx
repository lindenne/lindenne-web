import {
  ButtonLink,
  NavLink,
  PopoverMenu,
  TopBar,
  WordmarkLink,
} from "@/components/foundations";
import {
  LAYOUT_COPY,
  MAIL_LINK,
  NAVIGATION,
  PRODUCT_MENU,
  SITE,
  STUDIO_MENU,
} from "@/content/site";

export function SiteHeader() {
  return (
    <TopBar
      brand={<WordmarkLink href="/">{SITE.name}</WordmarkLink>}
      navigation={
        <>
          <PopoverMenu label={LAYOUT_COPY.products} items={PRODUCT_MENU} />

          <PopoverMenu label={LAYOUT_COPY.studio} items={STUDIO_MENU} />

          <NavLink href="/team">{LAYOUT_COPY.team}</NavLink>
        </>
      }
      menu={<PopoverMenu label={LAYOUT_COPY.menu} items={NAVIGATION} align="end" />}
      action={<ButtonLink href={MAIL_LINK}>{LAYOUT_COPY.write}</ButtonLink>}
    />
  );
}
