---
title: "播放 RTTTL 音调"
action: smlight.play_rtttl
domain: smlight
description: "在 SMLIGHT Ultima 设备的内置蜂鸣器上播放铃声文本传输语言（RTTTL）音调。"
since: "2026.6"
---

通过此动作，您可以使用 <abbr title="Ring Tone Text Transfer Language">RTTTL</abbr>（一种用于编码简单曲调的紧凑文本格式）在 SMLIGHT Ultima 设备的内置蜂鸣器上播放旋律。如果您想进一步了解该格式，请参阅[铃声文本传输语言](https://en.wikipedia.org/wiki/Ring_Tone_Text_Transfer_Language)。您可以使用 [RTTTL Player](https://1j01.github.io/rtttl.js/) 查找并预览示例音调。

您可以用它为自动化添加声音通知，例如有人到家时的门铃声，或传感器触发时的警报声。

如果您的源音调是完整的 RTTTL 字符串，例如 `Doorbell:d=4,o=5,b=100:e,c`，请按如下方式将其拆分到动作的各个字段中：将 `duration` 设置为 `4`，`octave` 设置为 `5`，`bpm` 设置为 `100`，并将 `notes` 设置为 `"e,c"`。

{% include actions/ui_header.md %}

要从自动化或脚本中播放音调：

1. 转到 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择**创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **SMLIGHT SLZB: Play RTTTL tone**。
6. 选择要在其上播放音调的 SMLIGHT Ultima 设备。
7. 将**音符**字段设置为要播放的音符序列，并设置默认的**八度**。
8. _可选_：设置**时值**和 **BPM** 以控制默认音符长度和节奏。
9. 选择**保存**。

### UI 中的选项

{% options_ui %}
Device:
  description: 要在其上播放音调的 SMLIGHT Ultima 设备。支持的型号包括 SLZB-Ultima3 和 SLZB-Ultima4。
Duration:
  description: 所有未单独指定时值的音符共用的默认音符时值。有效值为 1、2、4、8、16 和 32。
  required: false
Octave:
  description: 未单独指定八度的音符使用的默认八度。有效值为 4 到 7。
BPM:
  description: 音调的节奏，以每分钟节拍数表示。
  required: false
Notes:
  description: RTTTL 格式的音符序列，例如 `8d,8d#,8e,c6`。前导数字为该音符单独设置时值。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `smlight.play_rtttl`。一个基本示例如下：

{% example %}
action: |
  action: smlight.play_rtttl
  data:
    device_id: 1234567890abcdef1234567890abcdef
    octave: 5
    notes: "8e,c"
{% endexample %}

这会在具有给定 ID 的 SMLIGHT Ultima 设备上播放一段简短的双音符音调。

### YAML 中的选项

{% options_yaml %}
device_id:
  description: >
    要在其上播放音调的 SMLIGHT Ultima 设备的 ID。支持的型号包括 SLZB-Ultima3 和 SLZB-Ultima4。
  required: true
  type: string
duration:
  description: >
    应用于所有未单独指定时值的音符的默认音符时值。有效值为 `1`、`2`、`4`、`8`、`16` 和 `32`。
  required: false
  type: integer
  default: 4
octave:
  description: >
    未单独指定八度的音符使用的默认八度。有效值为 `4` 到 `7`。
  required: true
  type: integer
bpm:
  description: >
    音调的节奏，以每分钟节拍数表示。
  required: false
  type: integer
  default: 63
notes:
  description: >
    RTTTL 格式的音符序列，例如 `8d,8d#,8e,c6`。前导数字为单个音符设置时值，因此 `8d` 表示一个八分音符。没有前导数字的音符使用 `duration` 中设置的值。
  required: true
  type: string
{% endoptions_yaml %}

## 了解更多

- 只有 SMLIGHT Ultima 设备（例如 SLZB-Ultima3 和 SLZB-Ultima4）具有内置蜂鸣器。此动作对其他 SLZB 型号无效。
- 您可以在自动化中使用 RTTTL 音调之前，通过 [RTTTL Player](https://1j01.github.io/rtttl.js/) 进行预览。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：前门打开时播放门铃声

当前门传感器检测到门打开时，播放叮咚门铃声。

- **触发器**：状态改变：前门传感器变为 _on_
- **动作**：SMLIGHT SLZB: Play RTTTL tone
  - **设备**：SLZB-Ultima3
  - **八度**：5
  - **BPM**：100
  - **音符**：`8e,c`

{% details "YAML example for a doorbell chime on door open" %}

{% example %}
automation: |
  alias: "Play chime when front door opens"
  triggers:
    - trigger: state
      entity_id: binary_sensor.front_door
      to: "on"
  actions:
    - action: smlight.play_rtttl
      data:
        device_id: 1234567890abcdef1234567890abcdef
        duration: 4
        octave: 5
        bpm: 100
        notes: "8e,c"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
