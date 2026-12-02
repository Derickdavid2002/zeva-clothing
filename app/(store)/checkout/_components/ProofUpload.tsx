
"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import {
  MdArrowBack,
  MdCloudUpload,
  MdImage,
  MdClose,
  MdCheckCircle,
  MdChangeCircle,
} from "react-icons/md"

const ACCEPTED_TYPES = ["image/jpeg", "image/jpg", "image/png", "image/webp"]
const MAX_FILE_SIZE = 5 * 1024 * 1024

export default function ProofUpload({
  loading,
  onSubmit,
  onBack,
}: {
  loading: boolean
  onSubmit: (file: File) => Promise<void>
  onBack: () => void
}) {
  const [file, setFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState("")

  useEffect(() => {
    if (!file) {
      setPreview(null)
      return
    }

    const url = URL.createObjectURL(file)
    setPreview(url)

    return () => URL.revokeObjectURL(url)
  }, [file])

  const handleFileChange = (selectedFile?: File) => {
    if (!selectedFile) return

    if (!ACCEPTED_TYPES.includes(selectedFile.type)) {
      setError("Please upload a JPG, PNG or WEBP image.")
      return
    }

    if (selectedFile.size > MAX_FILE_SIZE) {
      setError("File too large. Maximum size is 5MB.")
      return
    }

    setError("")
    setFile(selectedFile)
  }

  const handleSubmit = async () => {
    if (!file) {
      setError("Please upload your proof of payment.")
      return
    }

    setUploading(true)
    setError("")

    try {
      await onSubmit(file)
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to place order. Please try again."
      )
    } finally {
      setUploading(false)
    }
  }

  const busy = loading || uploading

  const fileInput = (onChange: (file?: File) => void) => (
    <input
      type="file"
      accept="image/jpeg,image/jpg,image/png,image/webp"
      onChange={(e) => {
        onChange(e.target.files?.[0])
        e.currentTarget.value = ""
      }}
      className="hidden"
    />
  )

  return (
    <div className="rounded-2xl border border-[#1e1e1e] bg-[#111111] p-6 md:p-8">
      <h2 className="mb-1 text-lg font-bold tracking-wide text-white">
        Upload Payment Proof
      </h2>
      <p className="mb-6 text-sm text-white/30">
        Upload a screenshot of your transfer confirmation
      </p>

      {!file || !preview ? (
        <label className="mb-6 block cursor-pointer">
          <div className="flex h-[220px] w-full flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-[#1e1e1e] bg-white/[0.02] transition-colors hover:border-[#B9A5E8]/40 hover:bg-[#B9A5E8]/[0.03]">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#1e1e1e] bg-white/5">
              <MdImage size={26} className="text-white/20" />
            </div>

            <div className="px-4 text-center">
              <p className="text-sm font-semibold text-white/40">
                Tap to upload payment screenshot
              </p>
              <p className="mt-1 text-[11px] text-white/20">
                PNG, JPG, WEBP supported · Max 5MB
              </p>
            </div>

            <div className="flex items-center gap-2 rounded-xl border border-[#B9A5E8]/20 bg-[#B9A5E8]/[0.08] px-4 py-2">
              <MdCloudUpload size={14} className="text-[#B9A5E8]" />
              <span className="text-xs font-semibold text-[#B9A5E8]/70">
                Browse Files
              </span>
            </div>
          </div>

          {fileInput(handleFileChange)}
        </label>
      ) : (
        <div className="mb-6">
          <div className="relative min-h-[280px] overflow-hidden rounded-2xl border border-green-500/30 bg-[#0a0a0a]">
            <img
              src={preview}
              alt="Payment proof"
              className="block max-h-[400px] w-full object-contain p-2"
            />

            <div className="absolute right-3 top-3 flex gap-2">
              <label className="flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/15 bg-black/70 px-3 py-1.5 text-xs font-semibold text-white/70 backdrop-blur-md transition-colors hover:text-white">
                <MdChangeCircle size={13} />
                Change
                {fileInput(handleFileChange)}
              </label>

              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label="Remove image"
                onClick={() => {
                  setFile(null)
                  setError("")
                }}
                className="h-7 w-7 rounded-lg border border-white/15 bg-black/70 text-white/70 hover:bg-black hover:text-white"
              >
                <MdClose size={14} />
              </Button>
            </div>

            <div className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full border border-green-500/30 bg-green-500/15 px-3 py-1.5 backdrop-blur-md">
              <MdCheckCircle size={12} className="text-green-400" />
              <span className="text-[11px] font-semibold text-green-400">
                Ready to submit
              </span>
            </div>
          </div>

          <div className="mt-2 flex items-center justify-between px-1">
            <p className="max-w-[70%] truncate text-[11px] text-white/25">
              {file.name}
            </p>
            <p className="text-[11px] text-white/25">
              {(file.size / 1024 / 1024).toFixed(1)}MB
            </p>
          </div>
        </div>
      )}

      {error && (
        <div className="mb-4 rounded-xl border border-red-500/20 bg-red-500/[0.08] px-4 py-3">
          <p className="text-[12px] font-semibold text-red-400">{error}</p>
        </div>
      )}

      <div className="mb-6 flex items-start gap-2 rounded-xl border border-[#1e1e1e] bg-white/[0.03] p-3">
        <MdImage size={13} className="mt-0.5 shrink-0 text-white/25" />
        <p className="text-[12px] leading-relaxed text-white/30">
          Make sure your screenshot clearly shows the{" "}
          <strong className="text-white/50">transaction amount</strong>,{" "}
          <strong className="text-white/50">date</strong> and{" "}
          <strong className="text-white/50">confirmation</strong>.
        </p>
      </div>

      <div className="flex gap-3">
        <Button
          type="button"
          onClick={onBack}
          variant="outline"
          disabled={busy}
          className="h-12 flex-1 gap-2 border-[#1e1e1e] bg-transparent text-white/40 hover:border-white/20 hover:text-white"
        >
          <MdArrowBack size={16} />
          Back
        </Button>

        <Button
          type="button"
          onClick={handleSubmit}
          disabled={!file || busy}
          className="h-12 flex-1 gap-2 border-none bg-gradient-to-r from-[#B9A5E8] to-[#8063B5] text-sm font-bold tracking-wide text-white shadow-[0_0_30px_rgba(185,165,232,0.35)] hover:opacity-90 disabled:opacity-40"
        >
          {busy ? (
            <>
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
              {uploading ? "Uploading..." : "Placing Order..."}
            </>
          ) : (
            <>
              <MdCloudUpload size={16} />
              Submit Order
            </>
          )}
        </Button>
      </div>
    </div>
  )
}
