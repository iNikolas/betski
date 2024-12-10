"use client";

import React from "react";

import { cn } from "@/utils/helpers";

import { TableProps } from "./types";
import { useScrollEnd } from "./utils/hooks";

export function Table({
  className,
  headers,
  showHeader = true,
  onScrollEnd,
  rows,
  children,
  ...props
}: TableProps) {
  const ref = useScrollEnd({ rows, onScrollEnd });

  return (
    <div className={cn("overflow-auto", className)} {...props}>
      {children}
      <table className="table table-lg table-pin-rows">
        {showHeader && (
          <thead>
            <tr className="bg-base-180">
              {headers.map((header) => (
                <th className={header.className} key={header.key}>
                  {header.label}
                </th>
              ))}
            </tr>
          </thead>
        )}
        <tbody className="[&_tr:nth-child(even)]:bg-base-180">
          {rows.map((row, index) => {
            return (
              <tr {...(index === rows.length - 1 && { ref })} key={row.key}>
                {headers.map((header) => (
                  <td key={`${header.key}-${row.key}`}>{row[header.key]}</td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
