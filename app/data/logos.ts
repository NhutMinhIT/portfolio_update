/**
 * Logos of the companies and schools in the hero strip, with their white ground removed
 * (transparent PNGs, trimmed to the mark).
 */
import thaco from "../../public/logos/thaco.png";
import dienMayPhucNguyen from "../../public/logos/dien-may-phuc-nguyen.png";
import phucNguyenLogistics from "../../public/logos/phuc-nguyen-logistics.png";
import daoukiwoom from "../../public/logos/daoukiwoom.png";
import fptSoftware from "../../public/logos/fpt-software.png";
import fsb from "../../public/logos/fsb.png";
import fptUniversity from "../../public/logos/fpt-university.png";

export const logos = {
  thaco,
  dienMayPhucNguyen,
  phucNguyenLogistics,
  daoukiwoom,
  fptSoftware,
  fsb,
  fptUniversity,
};

export type LogoKey = keyof typeof logos;
