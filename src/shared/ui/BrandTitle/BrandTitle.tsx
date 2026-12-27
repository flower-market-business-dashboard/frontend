import { APP_NAME } from "@/shared/config";
import { cBrandTitle as styles } from "@/shared/styles";

export const BrandTitle = () => <p className={styles.brand}>{APP_NAME}</p>;
