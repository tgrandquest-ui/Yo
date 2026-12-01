({
  default: plugin({
    preInit({ themes }) {
      const variants = [{ path: 'assets/fonts/Minecraft.ttf', weight: 500 }];

      themes.registerGroup('minecraft', { name: 'Minecraft' });
      themes.registerFontPack('minecraft', 'minecraft', {
        name: 'Minecraft',
        description: 'Pixel lettering by Craftron Gaming.',
        families: {
          'ggsans-Normal': variants,
          'ggsans-Medium': variants,
          'ggsans-Semibold': variants,
          'ggsans-Bold': variants,
          'ggsans-ExtraBold': variants,
        },
      });
    },
  }),
})
