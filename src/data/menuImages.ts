import type { ImageSourcePropType } from 'react-native';

// Menu cards and dish details use this shared map for the same local photos.
export const MENU_IMAGES: Record<string, ImageSourcePropType> = {
  plov: require('../../assets/images/plov.jpg'),
  samsa: require('../../assets/images/samsa.jpg'),
  manti: require('../../assets/images/manti.jpg'),
  lagman: require('../../assets/images/lagman.jpg'),
  shashlik: require('../../assets/images/shashlik.jpg'),
  'achichuk-salad': require('../../assets/images/achichuk-salad.jpg'),
  'uzbek-bread': require('../../assets/images/uzbek-bread.jpg'),
};
