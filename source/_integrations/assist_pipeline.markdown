---
description: Assist pipeline 集成。
ha_release: '2023.5'
ha_domain: assist_pipeline
related:
  - docs: /docs/configuration/
    title: 配置文件
  - docs: /voice_control/voice_remote_local_assistant/
    title: 配置语音管道
  - docs: /voice_control/
    title: Assist
---

**Assist pipeline** {% term integration %} 集成为 Home Assistant 中的 [Assist](/home-assistant/voice_control/) 语音助手提供了基础。

对于大多数用户来说，无需手动安装此集成。Assist pipeline 集成是默认配置的一部分，如果其他集成需要，会自动进行设置。
如果您没有使用默认的 {% term integration %}，则需要在 {% term "`configuration.yaml`" %} 文件中添加以下内容。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
assist_pipeline:
```

更多信息，请参考[配置管道](/home-assistant/voice_control/voice_remote_local_assistant/)的步骤说明。

## 调试录音

如果 Assist 无法理解您或对唤醒词没有反应，您可以保存语音命令的音频，并收听 Home Assistant 实际接收到的内容。

{% important %}
**存在录制私人对话和磁盘空间耗尽的风险**

如果 Home Assistant 自身监听唤醒词，调试录音会保存它在等待唤醒词期间麦克风拾取到的所有内容，而不仅仅是您的命令。Home Assistant 从不删除这些录音，因此它们会一直占用磁盘空间，直到您手动删除。

为避免这种情况：

- 仅在重现问题时开启调试录音。
- 完成后，[关闭调试录音](#turning-off-debug-recording)并删除录音文件夹。
{% endimportant %}

### 录制语音命令以进行调试

前提条件：

- 您可以[编辑 `configuration.yaml` 文件](/home-assistant/docs/configuration/#editing-configurationyaml)。
- 在 Home Assistant OS 上：已安装 [Samba 应用](/home-assistant/common-tasks/os/#installing-and-using-the-samba-app)，以便您可以从其他计算机打开录音。

1. 在您的 {% term "`configuration.yaml`" %} 文件中，在 `assist_pipeline` 下添加 `debug_recording_dir`：

   ```yaml
   # Example configuration.yaml entry
   assist_pipeline:
     debug_recording_dir: /share/assist_pipeline
   ```

   - 在 Home Assistant OS 上，请使用 `/share` 中的文件夹。这是 Samba 应用中的 **share** 文件夹。
   - 在其他安装类型上，请使用可以从 Home Assistant 外部访问的文件夹。
   - 如果文件夹不存在，Home Assistant 会自动创建。
2. 重启 Home Assistant。
3. 重现问题：对出现问题的设备说出唤醒词和您的命令。
4. 打开录音所在的文件夹。
   - 每个语音命令都有自己的文件夹：`<debug_recording_dir>/<device ID>/<assistant name>/<number>`。如果命令并非来自设备，则没有 `<device ID>` 文件夹。
   - 要查找设备 ID，请前往 {% my devices title="**Settings** > **Devices & services** > **Devices**" %} 并选择该设备。ID 是 URL 的最后一部分。
   - 文件夹编号不是日期。要找到最新的录音，请按 **Date modified**（修改日期）排序。
5. 收听录音。
   - `01_stt-*.wav`：发送到语音转文本（speech-to-text）的音频。
   - `00_wake-*.wav`：Home Assistant 为监听唤醒词而收听的音频。仅当 Home Assistant（而非设备本身）检测到唤醒词时才会保存。
   - 结果：您可以听到唤醒词检测和语音转文本所接收到的内容。

完成后，请[关闭调试录音](#turning-off-debug-recording)。

### 关闭调试录音

1. 在您的 {% term "`configuration.yaml`" %} 文件中，删除 `debug_recording_dir` 这一行。
2. 重启 Home Assistant。
3. 删除录音所在的文件夹。
