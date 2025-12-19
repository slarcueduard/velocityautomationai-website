import { cn } from "@/lib/utils";
import React from "react";

export function VelocityAiLogo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 400 100"
      className={cn("w-auto h-12 object-contain", className)}
      xmlns="http://www.w3.org/2000/svg"
    >
      <g transform="translate(10, 10)">
        {/* Symbol Group */}
        <g transform="scale(1.5) translate(10, 5)">
          {/* Teal Swoosh */}
          <path
            d="M5 25 C 15 5, 25 0, 35 10"
            stroke="hsl(var(--accent))"
            strokeWidth="4"
            fill="none"
            strokeLinecap="round"
          />
          {/* Gray Swoosh */}
          <path
            d="M10 30 C 20 15, 30 10, 40 20"
            stroke="hsl(var(--foreground))"
            strokeOpacity="0.8"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
          />

          {/* Brain Icon */}
          <g transform="translate(18, 5) scale(0.9)">
            <path
              d="M10,1 C4.5,1,1,5.5,1,11 C1,16.5,4.5,21,10,21 C15.5,21,19,16.5,19,11 C19,5.5,15.5,1,10,1 Z"
              fill="none"
              stroke="hsl(var(--foreground))"
              strokeWidth="1.5"
            />
            {/* Brain Lines */}
            <path
              d="M10,1 L10,5 M10,21 L10,17 M5.2,4.5 L7.5,7.5 M14.8,17.5 L12.5,14.5 M14.8,4.5 L12.5,7.5 M5.2,17.5 L7.5,14.5 M2,11 L6,11 M18,11 L14,11"
              stroke="hsl(var(--foreground))"
              strokeWidth="1"
              strokeLinecap="round"
            />
            {/* Circuit Dots */}
            <circle cx="10" cy="5" r="0.8" fill="hsl(var(--foreground))" />
            <circle cx="10" cy="17" r="0.8" fill="hsl(var(--foreground))" />
            <circle cx="7.5" cy="7.5" r="0.8" fill="hsl(var(--foreground))" />
            <circle cx="12.5" cy="14.5" r="0.8" fill="hsl(var(--foreground))" />
            <circle cx="6" cy="11" r="0.8" fill="hsl(var(--foreground))" />
            <circle cx="14" cy="11" r="0.8" fill="hsl(var(--foreground))" />
          </g>

          {/* Arrow */}
          <path
            d="M25 28 L 45 8"
            stroke="hsl(var(--primary))"
            strokeWidth="5"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M40 8 L 45 8 L 45 13"
            stroke="hsl(var(--primary))"
            strokeWidth="5"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>

        {/* Text Group */}
        <g transform="translate(140, 55)">
          <text
            fontFamily="sans-serif"
            fontSize="22"
            fontWeight="bold"
            letterSpacing="1"
          >
            <tspan fill="hsl(var(--primary))">VELOCITY</tspan>
            <tspan fill="hsl(var(--muted-foreground))" dx="5">AUTOMATION</tspan>
            <tspan fill="hsl(var(--accent))" dx="5">AI</tspan>
          </text>
        </g>
      </g>
    </svg>
  );
}