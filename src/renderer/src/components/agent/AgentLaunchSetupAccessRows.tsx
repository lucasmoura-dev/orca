import type { AgentLaunchSetupPanelProps } from './AgentLaunchSetupPanel'
import { ClaudeLaunchAccountRow } from './launch-settings/ClaudeLaunchAccountRow'

/** A Claude launch's account row in the picker card; Permissions live under the picker. */
export function AgentLaunchSetupAccessRows({
  entry,
  draft,
  getDraft,
  onDraftChange,
  disabled
}: Pick<
  AgentLaunchSetupPanelProps,
  'entry' | 'draft' | 'getDraft' | 'onDraftChange' | 'disabled'
>): React.JSX.Element | null {
  if (entry.agent !== 'claude') {
    return null
  }
  return (
    <ClaudeLaunchAccountRow
      worktreeId={entry.worktreeId}
      value={draft.claudeAccount}
      disabled={disabled}
      onChange={(claudeAccount) => {
        const current = getDraft()
        if (current) {
          onDraftChange({ ...current, claudeAccount }, 'choice')
        }
      }}
    />
  )
}
