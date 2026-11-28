import { Music, X } from "lucide-react"
import { Dialog } from "radix-ui"
import { useFormContext, useWatch } from "react-hook-form"
import { useTranslation } from "react-i18next"
import type { QuizzFormValues } from "@razzia/web/features/quizz/contexts/quizz-editor-context"
import ConfigSection from "@razzia/web/features/quizz/components/QuestionEditor/QuestionEditorConfig/ConfigSection"
import MusicField from "@razzia/web/features/quizz/components/QuizzMusicSettings/MusicField"

const QuizzMusicSettings = () => {
  const { control } = useFormContext<QuizzFormValues>()
  const music = useWatch({ control, name: "music" })
  const { t } = useTranslation()
  const count = [music?.lobby, music?.answers].filter(Boolean).length

  return (
    <Dialog.Root>
      <Dialog.Trigger className="flex h-9 items-center gap-1.5 rounded-lg bg-accent px-3 text-sm font-semibold text-accent-foreground hover:brightness-[1.05] active:brightness-[0.95]">
        <Music className="size-4" />
        {t("quizz:music.title")}
        {count > 0 && (
          <span className="rounded-full bg-primary px-1.5 text-xs text-white">
            {count}
          </span>
        )}
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/40 data-[state=open]:animate-fade" />

        <Dialog.Content
          aria-describedby={undefined}
          className="fixed top-1/2 left-1/2 z-50 flex max-h-[85dvh] w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 flex-col gap-4 overflow-y-auto rounded-xl bg-background p-6 shadow-xl data-[state=open]:animate-fade"
        >
          <Dialog.Close
            aria-label={t("common:close")}
            className="absolute top-5 right-5 rounded-md p-1 text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            <X className="size-5" />
          </Dialog.Close>

          <Dialog.Title className="pr-8 text-lg font-semibold text-foreground">
            {t("quizz:music.dialogTitle")}
          </Dialog.Title>

          <ConfigSection title={t("quizz:music.title")}>
            <MusicField
              musicKey="lobby"
              label={t("quizz:music.lobby")}
              hint={t("quizz:music.lobbyHint")}
              emptyLabel={t("quizz:music.none")}
            />
            <MusicField
              musicKey="answers"
              label={t("quizz:music.answers")}
              hint={t("quizz:music.answersHint")}
              emptyLabel={t("quizz:music.defaultTrack")}
            />
          </ConfigSection>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}

export default QuizzMusicSettings
