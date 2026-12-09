---
description: 将 Version 集成接入 Home Assistant 的说明。
ha_release: 0.52
ha_domain: version
---

**Version** {% term integration %} 可以显示当前的 Home Assistant Core 版本。

{% include integrations/config_flow.md %}

## 版本来源

通过此 {% term integration %}，您可以选择多种来源来获取版本。

{% configuration_basic %}
Local installation:
  description: 这将获取您当前正在运行的版本。
Home Assistant Versions:
  description: 这将使用与 Supervisor 相同的来源，根据您选择的通道和镜像检查更新。
Home Assistant Website:
  description: 这将检查您当前阅读此内容的网站，以查找最新版本。
Docker Hub:
  description: 这将根据您选择的通道和镜像，检查发布到 Docker Hub 的最新标签。
Python Package Index (PyPI):
  description: 这将在 PyPI 上检查最新发布的软件包。
{% endconfiguration_basic %}

## 实体

此 {% term integration %} 创建的实体取决于您设置时选择的来源（您也可以多次设置该 {% term integration %} 以使用更多来源）。

### 传感器

对于所有来源，该 {% term integration %} 都会创建一个 [sensor](/home-assistant/integrations/sensor) {% term entity %}，显示发布到该来源的最新版本。

### 二进制传感器

对于所有来源（["Local installation"](#local-installation) 来源除外），该 {% term integration %} 都会创建一个 [binary_sensor](/home-assistant/integrations/binary_sensor) {% term entity %}，显示该来源上是否发布了比您当前运行版本更新的版本。
