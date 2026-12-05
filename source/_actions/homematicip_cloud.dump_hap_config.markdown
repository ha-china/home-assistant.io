---
title: "转储 HAP 配置"
action: homematicip_cloud.dump_hap_config
domain: homematicip_cloud
description: "转储 Homematic IP 接入点的配置。"
related_actions:
  - homematicip_cloud.set_active_climate_profile
  - homematicip_cloud.set_home_cooling_mode
---

**HomematicIP Cloud：转储 HAP 配置** 动作会将你的 Homematic IP 接入点的配置写入文件。当你需要原始配置进行故障排查或开发时，这会很有帮助。

此动作仅对 Home Assistant 管理员可用。

{% include actions/ui_header.md %}

要通过自动化或脚本转储接入点配置：

1. 转到 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他对象调用时运行。
4. 在 **则执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **HomematicIP Cloud：转储 HAP 配置**。
6. 可选：设置 **配置输出路径**、**配置输出文件前缀**，以及是否 **匿名化** 配置。
7. 选择 **保存**。

此动作不支持目标。在界面中，系统不会提示你选择区域、设备、实体或标签。

### 界面中的选项

{% options_ui %}
Config output path:
  description: 存储配置的路径。默认为你的 Home Assistant 配置目录。
  required: false
Config output file prefix:
  description: 配置文件的名称。接入点的序列化全球贸易项目编号（Serialized Global Trade Item Number，SGTIN）始终会附加在末尾。
  required: false
Anonymize:
  description: 开启以匿名化配置。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作称为 `homematicip_cloud.dump_hap_config`。一个基本示例如下：

{% example %}
action: |
  action: homematicip_cloud.dump_hap_config
  data:
    config_output_path: "/config"
    anonymize: true
{% endexample %}

这会将匿名化的配置转储到你的 Home Assistant 配置目录。

### YAML 中的选项

{% options_yaml %}
config_output_path:
  description: >
    存储配置的路径。默认为你的 Home Assistant 配置目录。
  required: false
  type: string
config_output_file_prefix:
  description: >
    配置文件的名称。接入点的序列化全球贸易项目编号（Serialized Global Trade Item Number，SGTIN）始终会附加在末尾。
  required: false
  default: hmip-config
  type: string
anonymize:
  description: >
    开启以匿名化配置。
  required: false
  default: true
  type: boolean
{% endoptions_yaml %}

## 须知

- 如果你想分享配置以便进行故障排查，优先使用集成页面上的 **下载诊断信息** 选项，它会为你匿名化敏感信息。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
