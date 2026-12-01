import type { SpeechModelManifest, SpeechModelProvider } from '../../shared/speech/speech-types'
import { hasCloudSpeechCredentials } from './cloud-transcription-target'
import {
  EMPTY_SELF_HOSTED_TRANSCRIPTION,
  hasSelfHostedTranscriptionEndpoint,
  type SelfHostedTranscriptionConfig
} from './openai-transcription-client'

/** Whether a model that runs on a server (OpenAI, a compatible provider or the user's own) can start dictating right now. */
export type CloudModelReadiness = (
  manifest: Pick<SpeechModelManifest, 'provider'>
) => Promise<boolean>

export function cloudModelReadiness(
  readSelfHostedTranscription: () => SelfHostedTranscriptionConfig = () =>
    EMPTY_SELF_HOSTED_TRANSCRIPTION,
  hasCredentials: (provider: SpeechModelProvider) => Promise<boolean> = hasCloudSpeechCredentials
): CloudModelReadiness {
  return async (manifest) =>
    manifest.provider === 'self-hosted'
      ? hasSelfHostedTranscriptionEndpoint(readSelfHostedTranscription())
      : await hasCredentials(manifest.provider)
}
