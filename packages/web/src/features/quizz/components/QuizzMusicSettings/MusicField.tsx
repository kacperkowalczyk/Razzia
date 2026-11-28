import { Library, Music, Upload, X } from "lucide-react"
import { type ChangeEvent, useState } from "react"
import { useFormContext, useWatch } from "react-hook-form"
import { useTranslation } from "react-i18next"
import type { UploadedMedia } from "@razzia/common/types/game"
import type { QuizzFormValues } from "@razzia/web/features/quizz/contexts/quizz-editor-context"
import { MEDIA_TYPES } from "@razzia/common/constants"
import Button from "@razzia/web/components/Button"
import Loader from "@razzia/web/components/Loader"
import MediaLibrary from "@razzia/web/features/quizz/components/QuestionEditor/MediaLibrary"
import ConfigField from "@razzia/web/features/quizz/components/QuestionEditor/QuestionEditorConfig/ConfigField"
import {
  AUDIO_UPLOAD_ACCEPT,
  useUploadMedia,
} from "@razzia/web/features/quizz/hooks/useUploadMedia"

export type MusicKey = "lobby" | "answers"

interface Props {
  musicKey: MusicKey
  label: string
  hint: string
  emptyLabel: string
}

const fileNameOf = (url: string) => {
  const name = url.split(/[?#]/u)[0].split("/").pop()

  return name ? decodeURIComponent(name) : url
}

const MusicField = ({ musicKey, label, hint, emptyLabel }: Props) => {
  const { control, setValue } = useFormContext<QuizzFormValues>()
  const value = useWatch({ control, name: `music.${musicKey}` })
  const [isLibraryOpen, setIsLibraryOpen] = useState(false)
  const { t } = useTranslation()

  const setMusic = (url: string | undefined) => {
    setValue(`music.${musicKey}`, url, { shouldDirty: true })
  }

  const handleSelect = (media: UploadedMedia) => {
    if (media.type === MEDIA_TYPES.AUDIO) {
      setMusic(media.url)
    }
  }

  const { upload, pendingCount } = useUploadMedia(handleSelect)
  const isUploading = pendingCount > 0

  const handleUpload = (e: ChangeEvent<HTMLInputElement>) => {
    upload(Array.from(e.target.files ?? []).slice(0, 1))
    e.target.value = ""
  }

  const handleOpenLibrary = () => {
    setIsLibraryOpen(true)
  }

  const handleRemove = () => {
    setMusic(undefined)
  }

  return (
    <ConfigField>
      <ConfigField.Label
        icon={<Music className="size-4 text-muted-foreground" />}
        label={label}
      />

      <div className="flex items-center gap-2 rounded-lg border-2 border-accent px-3 py-2">
        <p
          className="min-w-0 flex-1 truncate text-sm font-semibold text-foreground"
          title={value}
        >
          {value ? (
            fileNameOf(value)
          ) : (
            <span className="font-normal text-muted-foreground">
              {emptyLabel}
            </span>
          )}
        </p>

        {value && (
          <button
            type="button"
            aria-label={t("quizz:music.remove")}
            title={t("quizz:music.remove")}
            onClick={handleRemove}
            className="rounded-md p-1 text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            <X className="size-4" />
          </button>
        )}
      </div>

      <div className="flex flex-wrap gap-2">
        <Button
          type="button"
          size="sm"
          onClick={handleOpenLibrary}
          className="bg-accent text-accent-foreground"
          classNameContent="gap-1.5"
        >
          <Library className="size-4" />
          {t("quizz:media.library")}
        </Button>

        <label
          aria-disabled={isUploading}
          className="flex cursor-pointer items-center gap-1.5 rounded-lg bg-primary px-3 py-1 text-sm font-semibold text-white hover:brightness-[1.05] active:brightness-[0.95] aria-disabled:cursor-wait aria-disabled:opacity-50"
        >
          {isUploading ? (
            <Loader className="size-4 text-white" />
          ) : (
            <Upload className="size-4" />
          )}
          {t("quizz:media.upload")}
          <input
            type="file"
            accept={AUDIO_UPLOAD_ACCEPT}
            className="hidden"
            disabled={isUploading}
            onChange={handleUpload}
          />
        </label>
      </div>

      <ConfigField.Description>{hint}</ConfigField.Description>

      <MediaLibrary
        open={isLibraryOpen}
        onOpenChange={setIsLibraryOpen}
        onSelect={handleSelect}
        typeFilter={MEDIA_TYPES.AUDIO}
      />
    </ConfigField>
  )
}

export default MusicField
