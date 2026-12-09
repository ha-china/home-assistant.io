---
description: 将 Victron Remote Monitoring 平台接入 Home Assistant 的实现说明。
ha_release: '2025.10'
ha_domain: victron_remote_monitoring
related:
  - url: https://vrm.victronenergy.com/
    title: Victron VRM Portal
  - url: https://vrm-api-docs.victronenergy.com/#/
    title: VRM JSON API v2 documentation
  - url: https://www.victronenergy.com/media/pg/VRM_Portal_manual/en/introduction.html
    title: VRM Portal manual
---

**Victron Remote Monitoring**（VRM）{% term integration %} 集成可将 [Victron Energy](https://www.victronenergy.com/) 的 <abbr title="Victron Remote Monitoring">VRM</abbr> 门户中的站点统计数据、太阳能发电和用电预测拉取到 Home Assistant 中。它提供次日、下一小时以及未来六天的发电和用电预测，还包括峰值时段预测。该集成需要至少 30 天的 VRM 历史数据才能提供预测。

## 前提条件

- <abbr title="Victron Remote Monitoring">VRM</abbr> 访问令牌（请妥善保密！）。可在 VRM Portal 中的 **Preferences** > **Integrations** > **Access tokens** 下创建，或使用[此链接](https://vrm.victronenergy.com/access-tokens)。
- 使用创建令牌的账户访问你的站点。

### 预测要求

- <abbr title="Victron Remote Monitoring">VRM</abbr> 安装需配备太阳能系统，且所有用电均通过逆变器或电网电表计量。
- 在预测出现之前，VRM 中需有至少 30 天的数据。

{% important %}
你的 <abbr title="Victron Remote Monitoring">VRM</abbr> 访问令牌可完全访问你的 VRM 门户，包括系统控制和数据检索。请像对待密码一样对待它：

- 不要分享它。
- 如怀疑泄露，请立即更换。
{% endimportant %}

{% include integrations/config_flow.md %}

## 设置说明

1. 出现提示时，粘贴你的 <abbr title="Victron Remote Monitoring">VRM</abbr> 访问令牌。
2. 验证通过后，该集成会自动获取该令牌可访问的站点列表。
3. 从下拉菜单中选择你的站点并完成设置。

## 数据更新

<abbr title="Victron Remote Monitoring">VRM</abbr> 集成每 60 分钟从 VRM API 获取一次新数据。

## 传感器实体

### 太阳能发电预测

- 预计发电量 — 昨天
- 预计发电量 — 今天
- 剩余发电量 — 今天
- 预计发电量 — 明天
- 发电量 — 当前小时
- 发电量 — 下一小时
- 峰值发电时间 — 昨天
- 峰值发电时间 — 今天
- 峰值发电时间 — 明天

### 用电预测

- 预计用电量 — 昨天
- 预计用电量 — 今天
- 剩余用电量 — 今天
- 预计用电量 — 明天
- 用电量 — 当前小时
- 用电量 — 下一小时
- 峰值用电时间 — 昨天
- 峰值用电时间 — 今天
- 峰值用电时间 — 明天

## 将 Victron Remote Monitoring 添加到能源仪表盘

太阳能发电预测可以添加到内置的[能源仪表盘](/home-assistant/docs/energy/)中，以便在查看实际能源数据的同时直观地了解预期的太阳能发电量。

### 前提条件

- 你必须先将太阳能电池板添加到能源仪表盘。
   - 如果尚未添加，请按照[能源仪表盘文档](/home-assistant/docs/energy/)中的说明添加你的太阳能电池板。

### 将 Victron Remote Monitoring 添加到能源仪表盘

1. 前往 {% my config_energy title="**Settings** > **Dashboards** > **Energy**" %}。
2. 在 **Solar panels** 部分中，选择你的太阳能电池板。
3. 在 **Solar production forecast** 下，选择你的 Victron Remote Monitoring 安装。
4. 选择 **Save**。
   - 无需其他参数。该集成会从你的 VRM 数据中获取预测。
   - **结果**：预测现在将显示在能源仪表盘的太阳能发电图表中。

## 故障排除

### 无法完成身份验证

#### 症状：“Invalid authentication”

#### 描述

这通常意味着所使用的令牌无效或已过期。

#### 解决方法

确认你使用的是正确的 <abbr title="Victron Remote Monitoring">VRM</abbr> 账户登录，然后尝试以下步骤：

1. 登录 VRM 门户，在 **Preferences** > **Integrations** > **Access tokens** 下（或使用[此链接](https://vrm.victronenergy.com/access-tokens)），删除当前令牌（如果存在）。
2. 在同一页面选择 **Add** 生成新令牌，输入令牌名称，将过期日期留空，然后选择 **Create token**。
3. 将新生成的令牌复制并粘贴到 Home Assistant 中，然后按照设置说明操作。

### 设置期间未列出任何站点

#### 症状：下拉菜单为空、“No sites found for this account” 或 “Site ID not found. Please check the ID and try again.”

#### 描述

该集成找不到与你的账户关联的任何站点或安装。

#### 解决方法

确认你使用的是正确的 <abbr title="Victron Remote Monitoring">VRM</abbr> 账户登录，并且你有权访问所需的站点或安装。

### 找不到传感器

#### 症状：传感器不可用或缺失

#### 描述

该集成无法获取预测数据。

#### 解决方法

1. 检查日志以及 **Settings** > **Devices & services** 页面是否有任何错误。
2. 检查你是否仍有权限访问所需的站点或安装。
3. 如果你重置或刚刚设置了 <abbr title="Victron Remote Monitoring">VRM</abbr> Forecasts，数据可能需要长达 30 天才会出现。

## 移除集成

此集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}

删除集成后，前往 VRM Portal 中的 **Preferences** > **Integrations** > **Access tokens**，或使用[此链接](https://vrm.victronenergy.com/access-tokens)移除该令牌。
