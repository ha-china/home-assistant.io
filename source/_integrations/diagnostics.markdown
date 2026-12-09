---
description: 诊断（diagnostics）集成允许您下载集成和设备的诊断信息，用于调试。
ha_release: 2022.2
ha_domain: diagnostics
related:
  - docs: /docs/configuration/troubleshooting/#debug-logs-and-diagnostics
    title: 调试日志和诊断
---

**诊断（Diagnostics）**{% term integration %}允许您为特定的{% term integration %}或{% term device %}下载诊断文件。在报告问题时分享此文件，可以帮助开发者更快地诊断和修复问题，因为它包含了相关的状态、配置和上下文信息，无需您手动描述每一个细节。

此集成始终处于启用状态，无需任何设置。但是，并非每个集成都会提供诊断数据。当没有可用数据时，下载选项将不会显示。

{% important %}
**关于诊断文件中的敏感信息**

在公开分享诊断文件之前（例如，在 GitHub issue 中），请先在任意文本编辑器中打开它，检查其内容。集成必须对敏感信息进行脱敏处理，例如 API 密钥、令牌和密码。脱敏后的值在文件中显示为 `**REDACTED**`，但在分享之前进行确认总是好的做法。
{% endimportant %}

## 下载诊断信息

您可以在 Home Assistant 中的两个位置下载诊断信息。

### 从集成页面

1. 前往{% my integrations title="**Settings** > **Devices & services**" %}。
2. 选择您想要获取诊断信息的集成。
3. 打开三点{% icon "mdi:dots-vertical" %}菜单，选择 **Download diagnostics**。

下载的文件包含该集成整体及其所有设备的信息。

### 从设备页面

1. 前往{% my integrations title="**Settings** > **Devices & services**" %}。
2. 选择集成，然后选择您想要获取诊断信息的设备。
3. 打开三点{% icon "mdi:dots-vertical" %}菜单，选择 **Download diagnostics**。

下载的文件仅包含该设备特定的信息，这在报告设备相关问题时非常有用。

<p class='img'>
<img class="no-shadow" src='/home-assistant/images/blog/2022-02/diagnostics.png' alt='Screenshot showing the Download Diagnostics button on a Sonos device page'>
设备页面上 Download diagnostics 按钮的截图。
</p>


## 相关内容

有关在报告问题时收集故障排除信息的更多通用指导，请参阅[调试日志和诊断](/home-assistant/docs/configuration/troubleshooting/#debug-logs-and-diagnostics)。
