"use client";

import { useState } from "react";
import { INDIA_SCOPE_NODES, type MapNode } from "@/data/jurisdictions";
import { cn } from "@/lib/utils";

export function IndiaScopeMap() {
  const [activeNode, setActiveNode] = useState<MapNode>(INDIA_SCOPE_NODES[0]);

  return (
    <div className="border border-gold/30 bg-navy text-ivory p-6 sm:p-8 lg:p-10">
      <div className="flex flex-col lg:flex-row gap-8 lg:gap-10 items-stretch">
        {/* Vector cartographic schematic */}
        <div className="relative flex-1 min-h-[360px] sm:min-h-[420px] flex items-center justify-center border border-gold/20 bg-[#0C1627] p-4">
          <svg
            viewBox="0 0 460 520"
            className="w-full max-w-[380px] h-auto"
            role="img"
            aria-label="Schematic map of India showing Nayayam's Chandigarh headquarters, Supreme Court of India in New Delhi, and collaborative High Court coverage across India"
          >
            {/* Subtle cartographic graticule */}
            <g stroke="rgba(185, 154, 98, 0.08)" strokeWidth="1">
              <line x1="40" y1="100" x2="420" y2="100" />
              <line x1="40" y1="200" x2="420" y2="200" />
              <line x1="40" y1="300" x2="420" y2="300" />
              <line x1="40" y1="400" x2="420" y2="400" />
              <line x1="120" y1="30" x2="120" y2="490" />
              <line x1="230" y1="30" x2="230" y2="490" />
              <line x1="340" y1="30" x2="340" y2="490" />
            </g>

            {/* Stylised geometric outline of India */}
            <path
              d="M196 36 L226 42 L248 64 L236 86 L252 104 L244 128 L266 150 L292 162 L322 174 L350 176 L378 158 L412 164 L424 188 L402 214 L384 226 L372 248 L352 252 L346 286 L316 304 L288 334 L268 370 L246 410 L226 456 L212 482 L198 462 L182 418 L168 372 L152 330 L132 296 L104 274 L84 246 L96 226 L124 222 L114 196 L136 164 L164 134 L168 106 L176 74 Z"
              fill="rgba(23, 40, 68, 0.72)"
              stroke="rgba(185, 154, 98, 0.55)"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />

            {/* Connection arcs from Chandigarh HQ */}
            <g
              stroke="rgba(185, 154, 98, 0.5)"
              strokeWidth="1.2"
              strokeDasharray="3 4"
              fill="none"
            >
              <line x1="206" y1="136" x2="215" y2="174" />
              <path d="M206 136 Q165 225 138 318" opacity="0.55" />
              <path d="M206 136 Q285 190 344 268" opacity="0.55" />
              <path d="M206 136 Q220 280 214 418" opacity="0.55" />
            </g>

            {/* Interactive Jurisdiction Nodes */}
            {INDIA_SCOPE_NODES.map((node) => {
              const isSelected = activeNode.id === node.id;
              const isHQ = node.kind === "hq";
              const isPrimary = node.kind === "primary";

              return (
                <g
                  key={node.id}
                  className="cursor-pointer"
                  onClick={() => setActiveNode(node)}
                >
                  {(isHQ || isSelected) && (
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={isHQ ? 14 : 11}
                      fill="none"
                      stroke="#B99A62"
                      strokeOpacity={isSelected ? 0.85 : 0.4}
                      strokeWidth="1"
                    />
                  )}
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={isHQ ? 6 : isPrimary ? 5 : 4}
                    fill={
                      isHQ
                        ? "#B99A62"
                        : isPrimary
                          ? "#F7F5F0"
                          : "rgba(247, 245, 240, 0.65)"
                    }
                    stroke="#101D32"
                    strokeWidth="1.5"
                  />
                  <text
                    x={node.x + 12}
                    y={node.y + 4}
                    fill={isSelected ? "#B99A62" : "#F7F5F0"}
                    fontSize={isHQ || isPrimary ? "11" : "10"}
                    fontFamily="var(--font-inter), sans-serif"
                    fontWeight={isHQ || isSelected ? "600" : "400"}
                  >
                    {node.label}
                  </text>
                </g>
              );
            })}
          </svg>

          <div className="absolute bottom-3 left-4 right-4 flex flex-wrap items-center justify-between gap-2 text-[10px] uppercase tracking-[0.16em] text-ivory/55">
            <span>Schematic Scope Map</span>
            <span>Single Office: Chandigarh</span>
          </div>
        </div>

        {/* Interactive detail & legend panel */}
        <div className="lg:w-[340px] flex flex-col justify-between gap-6">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-gold">
              Geographical Scope
            </p>
            <h3 className="mt-2 font-serif text-2xl text-ivory">
              Chandigarh Headquarters &amp; National Judicial Reach
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-ivory/75">
              Select a regional marker to view jurisdictional focus. Nayayam
              maintains its sole office in Chandigarh and undertakes matters in
              other High Courts strictly through appropriate professional
              arrangements.
            </p>
          </div>

          <div className="border border-gold/30 bg-navy-elevated p-5">
            <span className="text-[10px] uppercase tracking-[0.2em] text-gold">
              {activeNode.kind === "hq"
                ? "Sole Office & Primary High Court"
                : activeNode.kind === "primary"
                  ? "Supreme Court & Prior High Court Practice"
                  : "Collaborative Jurisdiction"}
            </span>
            <p className="mt-1.5 font-serif text-xl text-ivory">
              {activeNode.label}
            </p>
            <p className="mt-2 text-sm text-ivory/80 leading-relaxed">
              {activeNode.sublabel}
            </p>
          </div>

          {/* Legend */}
          <div className="space-y-2.5 border-t border-gold/20 pt-5 text-xs text-ivory/75">
            <div className="flex items-center gap-3">
              <span
                className={cn(
                  "inline-block h-3 w-3 rounded-full bg-gold ring-2 ring-gold/35"
                )}
              />
              <span>Headquarters (Chandigarh) &amp; Punjab and Haryana HC</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-ivory" />
              <span>Supreme Court of India &amp; Delhi High Court Exposure</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="inline-block h-2 w-2 rounded-full bg-ivory/65" />
              <span>
                Other High Courts (via professional arrangements only; no
                branch office)
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
