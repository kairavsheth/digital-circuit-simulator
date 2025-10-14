import React from 'react';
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
            className={`relative flex min-w-[220px] max-w-[260px] flex-col gap-4 rounded-[28px] border px-6 py-6 text-slate-100 shadow-[0_14px_30px_rgba(0,0,0,0.48)] ${moghul.className}`}
            style={{
                background: `linear-gradient(155deg, ${accentColor} 0%, rgba(19, 14, 25, 0.92) 65%, rgba(8, 6, 12, 0.98) 100%)`,
                borderColor: accentColor
            }}
        >
            <div className="flex items-center justify-between text-[9px] uppercase tracking-[0.35em] text-slate-200/80">
                <span>Gate</span>
                <span>{inputs.length}&nbsp;→&nbsp;{outputKeys.length}</span>
            </div>
            <span className="text-xl font-semibold tracking-wide text-amber-100 drop-shadow-sm">{data?.name}</span>
            <div className="flex w-full justify-between gap-4 text-[11px] text-slate-100/90">
                <div className="flex flex-col gap-1">
                    <span className="text-[10px] uppercase tracking-[0.25em] text-slate-300/70">Inputs</span>
                    {inputs.length ? inputs.map((input) => (
                        <span
                            key={input}
                            className="rounded-full bg-white/10 px-3 py-1 text-[11px] uppercase tracking-[0.2em] text-amber-100/90"
                        >
                            {input}
                        </span>
                    )) : <span className="text-xs text-slate-400/70">-</span>}
                </div>
                <div className="flex flex-col items-end gap-1">
                    <span className="text-[10px] uppercase tracking-[0.25em] text-slate-300/70">Outputs</span>
                    {outputKeys.length ? outputKeys.map((output) => (
                        <span
                            key={output}
                            className="rounded-full bg-white/10 px-3 py-1 text-[11px] uppercase tracking-[0.2em] text-emerald-100/90"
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
        </div>
    );
}

export default Gate;