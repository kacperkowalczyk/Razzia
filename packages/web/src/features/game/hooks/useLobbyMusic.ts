import { useEffect } from "react"
import type { Status } from "@razzia/web/features/game/utils/createStatus"
import { STATUS, type StatusDataMap } from "@razzia/common/types/game/status"

const LOBBY_MUSIC_VOLUME = 0.2

export const useLobbyMusic = (
  status: Status<StatusDataMap> | null,
  src?: string,
) => {
  const isInLobby = status?.name === STATUS.SHOW_ROOM

  useEffect(() => {
    if (!src || !isInLobby) {
      return
    }

    const audio = new Audio(src)
    audio.loop = true
    audio.volume = LOBBY_MUSIC_VOLUME
    audio.play().catch(() => {
      // Playback can be refused by the browser; the lobby stays silent.
    })

    return () => {
      audio.pause()
      audio.removeAttribute("src")
      audio.load()
    }
  }, [src, isInLobby])
}
