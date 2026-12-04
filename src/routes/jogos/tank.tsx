import { createFileRoute } from '@tanstack/react-router';
import { m } from '../../paraglide/messages.js';
import { GameDetailPage } from '../../components/site/GameDetailPage';
import { getPageMeta } from '../../utils/page-meta.js';

export const Route = createFileRoute('/jogos/tank')({
  head: () =>
    getPageMeta(
      '/jogos/tank',
      m.game_tank_meta_title(),
      m.game_tank_meta_description(),
    ),
  component: TankRoute,
});

function TankRoute() {
  return <GameDetailPage game="tank" />;
}
