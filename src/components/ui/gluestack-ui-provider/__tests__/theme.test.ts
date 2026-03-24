import {
  APP_THEME,
  GLUESTACK_THEME_TOKENS,
  getTabBarPalette,
} from '@/src/components/ui/gluestack-ui-provider/theme';

describe('gluestack theme', () => {
  it('uses the requested brand colors', () => {
    expect(APP_THEME.dark.primary).toBe('#2563EB');
    expect(APP_THEME.dark.background).toBe('#08111F');
  });

  it('maps semantic tokens for NativeWind/Gluestack', () => {
    expect(GLUESTACK_THEME_TOKENS.dark['--color-primary-600']).toBe('37 99 235');
    expect(GLUESTACK_THEME_TOKENS.dark['--color-background-0']).toBe('8 17 31');
  });

  it('returns the tab bar palette from the same source of truth', () => {
    expect(getTabBarPalette('dark')).toMatchObject({
      activeTintColor: '#2563EB',
      sceneBackgroundColor: '#08111F',
    });
  });
});
