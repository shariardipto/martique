"use client"

import * as React from "react"
import { Command as CommandPrimitive } from "cmdk"
import { cn } from "cn"
import { SearchIcon } from "lucide-react"

/* cmdk writes data-selected="false" on the rows that aren't chosen, so "data-selected:" fits every row.
   Only data-[selected=true] is the chosen one. */

function Command({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive>) {
  return (
    <CommandPrimitive
      data-slot="command"
      className={cn(
        "flex w-full min-w-0 flex-col overflow-hidden bg-popover text-popover-foreground",
        className
      )}
      {...props}
    />
  )
}

/** The field on its coloured strip. Children go to the right, inside the field. */
function CommandInput({
  className,
  children,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Input>) {
  return (
    <div
      data-slot="command-input-wrapper"
      className="border-b-[3px] border-outline bg-pop p-3 sm:p-4"
    >
      <label className="flex h-13 cursor-text items-center gap-3 rounded-full border-[3px] border-char bg-[#fffaf0] pr-2 pl-4 text-char">
        <SearchIcon className="size-5 shrink-0" aria-hidden />
        <CommandPrimitive.Input
          data-slot="command-input"
          className={cn(
            "h-full min-w-0 flex-1 bg-transparent text-base outline-hidden placeholder:text-char/60 sm:text-lg",
            className
          )}
          {...props}
        />
        {children}
      </label>
    </div>
  )
}

/** Grows and shrinks with its rows, up to the max height it is given. */
function CommandList({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.List>) {
  return (
    <CommandPrimitive.List
      data-slot="command-list"
      className={cn(
        "h-(--cmdk-list-height) scroll-py-3 overflow-x-hidden overflow-y-auto overscroll-contain outline-none transition-[height] duration-150 ease-out [scrollbar-color:var(--line)_transparent] [scrollbar-width:thin] motion-reduce:transition-none [&>[cmdk-list-sizer]]:p-3",
        className
      )}
      {...props}
    />
  )
}

function CommandGroup({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Group>) {
  return (
    <CommandPrimitive.Group
      data-slot="command-group"
      className={cn(
        "not-first:mt-3 **:[[cmdk-group-heading]]:px-3 **:[[cmdk-group-heading]]:pb-1.5 **:[[cmdk-group-heading]]:text-sm **:[[cmdk-group-heading]]:font-semibold **:[[cmdk-group-heading]]:text-dim",
        className
      )}
      {...props}
    />
  )
}

function CommandItem({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Item>) {
  return (
    <CommandPrimitive.Item
      data-slot="command-item"
      className={cn(
        "group/item flex min-h-11 cursor-pointer items-center gap-3 rounded-lg border-[2.5px] border-transparent px-2.5 text-base font-medium outline-hidden select-none data-[selected=true]:border-outline data-[selected=true]:bg-pop data-[selected=true]:text-char data-[selected=true]:shadow-[-3px_3px_0_var(--outline)] [&>svg]:size-5 [&>svg]:shrink-0",
        className
      )}
      {...props}
    />
  )
}

export { Command, CommandInput, CommandList, CommandGroup, CommandItem }
