---
description: 在 Home Assistant 中设置 Rhasspy 的说明。
ha_release: '2022.8'
ha_domain: rhasspy
---

**Rhasspy** {% term integration %} 允许您在 Home Assistant 安装中使用 [Rhasspy 语音助手](https://rhasspy.readthedocs.io)。Rhasspy 是一套开源、完全离线的语音助手服务，支持多种人类语言。

{% include integrations/config_flow.md %}

Rhasspy 有两种版本。如果您只是想试用一下，可以将麦克风和扬声器连接到运行 Home Assistant 的机器上，并将 Rhasspy Junior 作为 Home Assistant 的应用安装。安装完成后，您可以说出任意[这些预定义的句子](https://github.com/rhasspy/rhasspy-junior#domains)。

{% my supervisor_addon badge addon="47701997_rhasspy_junior" repository_url="https://github.com/rhasspy/hassio-addons" %}

适合有 Rhasspy 使用经验并想深入了解的用户。完整版 Rhasspy 允许调整每一个可能的设置，并且要求您在使用前完成这些调整。它也可以作为应用安装：

{% my supervisor_addon badge addon="47701997_rhasspy" repository_url="https://github.com/rhasspy/hassio-addons" %}
