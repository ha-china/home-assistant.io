---
description: 在 Home Assistant 中设置 homee 设备的说明。
ha_release: 2025.2
ha_domain: homee
---

[homee](https://hom.ee) 是一个智能家居系统，能够集成 Z-Wave、Zigbee、EnOcean 等多种协议。homee {% term integration %} 可让您在 Home Assistant 中使用 homee 的 {% term devices %}。

## 前提条件

您需要在 homee 应用中创建一个新用户。请创建一个仅供 Home Assistant 使用的用户。出于安全原因，建议您：

- 使用强而唯一的密码。
- 根据您想从 Home Assistant 执行的操作，限制该用户的权限。
- 不要将此账户用于任何其他用途。

1. 在 homee 应用中，点击左上角的菜单按钮。
2. 在打开的菜单右上角，点击齿轮 {% icon "mdi:gear-outline" %} 图标。
3. 选择 **Manage users**（管理用户）。
4. 选择 **Add user**（添加用户）并配置所需的值。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
  description: 您的 homee 的 IP 地址。
User:
  description: 您在前提条件中选择的用户名。
Password:
  description: 该用户的密码。
{% endconfiguration_basic %}

可用设备将自动显示在您的 Home Assistant 安装中。
您在 homee 中添加的设备会自动出现在 Home Assistant 中。如果您从 homee 中移除设备，它也会从 Home Assistant 中移除。

## 支持的设备

该集成基本上支持所有在 homee 中正常工作的设备。由于开发依赖于一份非官方且过时的接口描述以及逆向工程，设备的部分功能可能无法按预期工作。

已知设备及其状态的列表可以在[旧自定义集成的 wiki](https://github.com/Taraman17/hass-homee/wiki) 中找到。
如果您认为某个设备未得到正确支持，请参见[下文](#homee-device-not-working-as-expected)。

## 不支持的设备

homee cube 不会将 "Warema WMS Handsender" 遥控器的命令传递给外部 API。因此这些设备会显示在 Home Assistant 中，但没有任何功能。

## Homeegram（自动化）

Homeegram 是 homee 中的 {% term automations %}。该集成将它们实现为 {% term switches %}，用户可以触发它们，并且当 Homeegram 在 homee 中播放时它们会短暂开启，因此它们也可以用作 Home Assistant 中的 {% term trigger %}。
虽然用户可以在 HA 中关闭 Homeegram，但这不受支持，并且会引发错误。
默认情况下，仅启用至少执行两个动作的 Homeegram，以避免在您的 Home Assistant 安装中创建许多低价值的实体。

## 限制

更改的值由 homee 在固定的时间间隔内上报，并不总是实时的。例如，当窗帘移动时，位置每隔几秒才更新一次，中间状态可能会被 Home Assistant 遗漏。

## 示例

### 使用 Homeegram 作为触发器

如果您不想在 Home Assistant 中重新创建自动化，可以将现有的 Homeegram 用作触发器。

```YAML
triggers:
  - trigger: state
    entity_id:
      - switch.homeegrams_test_hg
    to:
      - "on"
actions:
  - action: cover.open_cover
    target:
      entity_id: cover.rolladen_arbeitszimmer
```

## 数据更新

homee 通过 WebSocket 连接将更改的值推送到 Home Assistant，因此该集成不会 {% term polling poll %}。某些值是按固定间隔到达的，而不是在它们更改的那一刻。详情请参见[限制](#limitations)。

## 故障排除

首先，请参阅通用的 [Home Assistant 故障排除指南](/home-assistant/docs/configuration/troubleshooting/)。

**homee** 集成支持[调试日志和诊断](/home-assistant/docs/configuration/troubleshooting/#debug-logs-and-diagnostics)。

### homee 设备未按预期工作

请确保该 {% term device %} 在 homee 中按预期工作。
如果 homee 设备显示在 Home Assistant 中，但未按预期工作或缺少 {% term entities %}，请打开一个[报告](https://github.com/home-assistant/core/issues)，并附上错误日志和该设备的 {% term diagnostics %} 数据。

### 集成未加载或 homee 设备未显示在 HA 中

请检查用于 Home Assistant 的 homee 用户是否有权限查看该设备。
如果是这种情况，请打开一个[报告](https://github.com/home-assistant/core/issues)，并附上错误日志和该 {% term integration %} 的诊断数据。

## 重新配置

此集成支持重新配置，即使在设备已经设置完成后，您也可以更改 IP 地址。

### 开始重新配置

1. 转到 {% my integrations title="**Settings** > **Devices & services**" %} 并选择 homee 集成卡片。
2. 从集线器列表中，选择您要重新配置的那个。
3. 在该条目旁边，选择三个点 {% icon "mdi:dots-vertical" %} 菜单。然后，选择 **Reconfigure**（重新配置）。

## 移除集成

此集成遵循标准的集成移除流程，集成移除后，您还可以从 homee 中移除该专用用户。

{% include integrations/remove_device_service.md %}
