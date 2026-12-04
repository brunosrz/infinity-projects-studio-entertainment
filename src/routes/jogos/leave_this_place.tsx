import { createFileRoute } from '@tanstack/react-router';
import { m } from '../../paraglide/messages.js';
import { GameDetailPage } from '../../components/site/GameDetailPage';
import { getPageMeta } from '../../utils/page-meta.js';

export const Route = createFileRoute('/jogos/leave_this_place')({
  head: () =>
    getPageMeta(
      '/jogos/leave_this_place',
      m.game_leave_meta_title(),
      m.game_leave_meta_description(),
    ),
  component: LeaveThisPlaceRoute,
});

function LeaveThisPlaceRoute() {
  return <GameDetailPage game="leave" />;
}
