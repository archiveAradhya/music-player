function SectionHeader({ action, eyebrow, title }) {
  return (
    <div className="flex items-end justify-between gap-4">
      <div className="min-w-0">
        {eyebrow ? (
          <p className="text-[11px] font-bold uppercase text-orange-200/70">
            {eyebrow}
          </p>
        ) : null}
        <h2 className="mt-2 truncate text-2xl font-black text-white sm:text-3xl">
          {title}
        </h2>
      </div>
      {action}
    </div>
  )
}

export default SectionHeader
