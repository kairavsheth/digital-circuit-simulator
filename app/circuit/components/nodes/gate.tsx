import React from 'react';
import Image from 'next/image';
import localFont from 'next/font/local';
import {NodeProps} from "reactflow";
import Target from "@/app/circuit/components/handles/target";
import Source from "@/app/circuit/components/handles/source";

const moghul = localFont({
    src: '../../../../public/font/Moghul.ttf',
    variable: '--font-moghul'
});

function Gate(props: NodeProps) {
    const {data, id} = props;
    const inputs: string[] = data?.inputs ?? [];
    const outputKeys: string[] = data?.outputs ? Object.keys(data.outputs) : [];
    const accentColor: string = data?.color ?? '#42345f';

    const getHandleOffset = (index: number, total: number) => {
        if (total <= 1) return 50;
        const spread = 70;
        const start = (100 - spread) / 2;
        return start + (spread * index / (total - 1));
    };

    return (
        <div
            className={`relative flex min-w-[170px] max-w-[190px] flex-col gap-2.5 rounded-[24px] border px-4 py-4 text-slate-100 shadow-[0_10px_22px_rgba(0,0,0,0.42)] ${moghul.className}`}
            style={{
                background: `linear-gradient(155deg, ${accentColor} 0%, rgba(19, 14, 25, 0.92) 65%, rgba(8, 6, 12, 0.98) 100%)`,
                borderColor: accentColor
            }}
        >
            <div className="flex items-center justify-between text-[9px] uppercase tracking-[0.35em] text-slate-200/80">
                <span>Gate</span>
                <span>{inputs.length}&nbsp;→&nbsp;{outputKeys.length}</span>
            </div>
            <span className="text-base font-semibold tracking-[0.32em] uppercase text-amber-100 drop-shadow-sm">{data?.name}</span>
            <div className="flex w-full justify-between gap-2.5 text-[9px] text-slate-100/90">
                <div className="flex flex-col gap-1.5">
                    <span className="text-[9px] uppercase tracking-[0.25em] text-slate-300/70">Inputs</span>
                    {inputs.length ? inputs.map((input) => (
                        <span
                            key={input}
                            className="rounded-full bg-white/10 px-2 py-0.5 text-[9px] uppercase tracking-[0.28em] text-amber-100/90"
                        >
                            {input}
                        </span>
                    )) : <span className="text-xs text-slate-400/70">-</span>}
                </div>
                <div className="flex flex-col items-end gap-1.5">
                    <span className="text-[9px] uppercase tracking-[0.25em] text-slate-300/70">Outputs</span>
                    {outputKeys.length ? outputKeys.map((output) => (
                        <span
                            key={output}
                            className="rounded-full bg-white/10 px-2 py-0.5 text-[9px] uppercase tracking-[0.28em] text-emerald-100/90"
                        >
                            {output}
                        </span>
                    )) : <span className="text-xs text-slate-400/70">-</span>}
                </div>
            </div>

            {inputs.map((input: string, idx: number) => (
                <Target
                    truth={data?.inputvalues?.[input]?.value}
                    title={input}
                    key={input}
                    id={`${id}-i-${input}`}
                    style={{
                        top: `${getHandleOffset(idx, inputs.length)}%`,
                    }}
                />
            ))}

            {outputKeys.map((output: string, idx: number) => (
                <Source
                    truth={data?.outputs?.[output]?.value}
                    title={output}
                    key={output}
                    id={`${id}-o-${output}`}
                    style={{
                        top: `${getHandleOffset(idx, outputKeys.length)}%`,
                    }}
                />
            ))}
            <button
                type="button"
                onClick={() => data?.remove?.()}
                className="nodrag absolute bottom-2 right-2 rounded-full border border-white/10 bg-black/45 p-1 transition hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
                aria-label="Delete gate node"
            >
                <Image src="/trash.svg" alt="Delete" width={14} height={14} />
            </button>
        </div>
    );
}

export default Gate;