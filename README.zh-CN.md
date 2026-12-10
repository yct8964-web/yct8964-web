![LOST FRAME，杨晨涛。题图为原创 Blender 光门习作的第 1005 帧。](assets/lost-frame.jpg)

我是**杨晨涛**。拍片时，我也给那些容易在交接中出错的环节写工具。这里放的是 LOST FRAME 的开源项目。

[影像作品集](https://lostframe.site/zh/) · [English](README.md)

### Frame Ledger · 渲染序列检查

渲染中断后，镜头里究竟缺哪几帧？指定文件夹和原定的起止帧，就能分清缺帧与空文件，复制 Blender 可读的补帧参数，或将 JSON 交给视频 Agent。

[在线体验](https://yct8964-web.github.io/frame-ledger/?lang=zh) · [源代码与快速入门](https://github.com/yct8964-web/frame-ledger/blob/main/README.zh-CN.md) · [六帧补渲实测](https://github.com/yct8964-web/frame-ledger/tree/main/examples/verification)

### 生成式影视控制层

这项研究关注导演的意图如何经过模型、工具与制作环节传递。首个可运行的实验 **Shot Check** 可以给同一个镜头切换能力配置，逐项查看哪些约束能够交付，哪些需要复核。

[体验 Shot Check](https://yct8964-web.github.io/control-layer-for-generative-filmmaking/) · [研究与代码](https://github.com/yct8964-web/control-layer-for-generative-filmmaking/blob/main/README.zh-CN.md) · [中文快速入门](https://github.com/yct8964-web/control-layer-for-generative-filmmaking/blob/main/examples/shot-check/README.zh-CN.md)

页首的光门是 Blender 程序化生成的第 1005 帧。[复现这个场景](https://github.com/yct8964-web/frame-ledger/blob/main/examples/gate-study.py)。
