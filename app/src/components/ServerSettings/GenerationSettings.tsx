import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Slider } from '@/components/ui/slider';
import { useServerStore } from '@/stores/serverStore';

export function GenerationSettings() {
  const maxChunkChars = useServerStore((state) => state.maxChunkChars);
  const setMaxChunkChars = useServerStore((state) => state.setMaxChunkChars);
  const crossfadeMs = useServerStore((state) => state.crossfadeMs);
  const setCrossfadeMs = useServerStore((state) => state.setCrossfadeMs);
  const normalizeAudio = useServerStore((state) => state.normalizeAudio);
  const setNormalizeAudio = useServerStore((state) => state.setNormalizeAudio);
  const autoplayOnGenerate = useServerStore((state) => state.autoplayOnGenerate);
  const setAutoplayOnGenerate = useServerStore((state) => state.setAutoplayOnGenerate);

  return (
    <Card role="region" aria-label="Generation Settings" tabIndex={0}>
      <CardHeader>
        <CardTitle>生成设置</CardTitle>
        <CardDescription>
          长文本生成控制。这些设置适用于所有引擎。
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label htmlFor="maxChunkChars" className="text-sm font-medium leading-none">
                自动分块限制
              </label>
              <span className="text-sm tabular-nums text-muted-foreground">
                {maxChunkChars} 字符
              </span>
            </div>
            <Slider
              id="maxChunkChars"
              value={[maxChunkChars]}
              onValueChange={([value]) => setMaxChunkChars(value)}
              min={100}
              max={5000}
              step={50}
              aria-label="Auto-chunking character limit"
            />
            <p className="text-sm text-muted-foreground">
              长文本在生成前会在句子边界处分块。较低的值可以提高长输出的质量。
            </p>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label htmlFor="crossfadeMs" className="text-sm font-medium leading-none">
                分块交叉淡入淡出
              </label>
              <span className="text-sm tabular-nums text-muted-foreground">
                {crossfadeMs === 0 ? '切断' : `${crossfadeMs}ms`}
              </span>
            </div>
            <Slider
              id="crossfadeMs"
              value={[crossfadeMs]}
              onValueChange={([value]) => setCrossfadeMs(value)}
              min={0}
              max={200}
              step={10}
              aria-label="Chunk crossfade duration"
            />
            <p className="text-sm text-muted-foreground">
              在分块之间混合音频以平滑过渡。设为 0 表示硬切。
            </p>
          </div>

          <div className="flex items-start gap-3">
            <Checkbox
              id="normalizeAudio"
              checked={normalizeAudio}
              onCheckedChange={setNormalizeAudio}
              className="mt-[6px]"
            />
            <div className="space-y-1">
              <label
                htmlFor="normalizeAudio"
                className="text-sm font-medium leading-none cursor-pointer"
              >
                音频标准化
              </label>
              <p className="text-sm text-muted-foreground">
                将输出音量调整到各次生成的一致水平。
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Checkbox
              id="autoplayOnGenerate"
              checked={autoplayOnGenerate}
              onCheckedChange={setAutoplayOnGenerate}
              className="mt-[6px]"
            />
            <div className="space-y-1">
              <label
                htmlFor="autoplayOnGenerate"
                className="text-sm font-medium leading-none cursor-pointer"
              >
                生成后自动播放
              </label>
              <p className="text-sm text-muted-foreground">
                生成完成后自动播放音频。
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
