import { useMantineTheme } from '@mantine/core';
import { useMediaQuery } from '@mantine/hooks';

export function useIsMobile() {
  const { breakpoints } = useMantineTheme();
  return useMediaQuery(`(width < ${breakpoints.sm})`, undefined, {
    getInitialValueInEffect: false,
  });
}
