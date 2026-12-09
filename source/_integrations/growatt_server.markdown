---
description: 如何在 Home Assistant 中集成 Growatt 服务器太阳能逆变器的说明。
ha_release: 0.99
ha_domain: growatt_server
---

**Growatt** {% term integration "integration 集成" %} 让您能够从 Growatt 逆变器获取数据，并控制某些逆变器设置。

配置完成后，该集成会连接到您的 Growatt 账户，并为您的电站和逆变器创建实体（entity），让您可以在 Home Assistant 中监控能源产量并控制设置。您可以在设置过程中选择多个区域服务器端点，以确保您的账户所在位置获得最佳连接。

如果您的 Growatt 账户中注册了多个电站，您可以在设置过程中选择要集成哪一个。

## 前提条件

- 一个 Growatt 系统和账户
- 您 Growatt 账户的登录凭据（用户名和密码）或 API 令牌

{% include integrations/config_flow.md %}

在设置过程中，系统会要求您提供以下参数：

{% configuration_basic %}
Server:
  description: "选择与您的 Growatt 账户所在位置相匹配的服务器区域。可用选项请参见下方的**服务器区域**部分。"
Username:
  description: "您的 Growatt 账户用户名（通常是您的电子邮件地址）。使用用户名和密码身份验证时必填。"
Password:
  description: "您的 Growatt 账户密码。使用用户名和密码身份验证时必填。"
API token:
  description: "用于身份验证的 Growatt API 令牌。使用 API 令牌身份验证时必填。"
Plant:
  description: "如果您的 Growatt 账户中注册了多个电站，请选择要集成的电站。"
{% endconfiguration_basic %}

### 服务器区域

**Server** 参数提供以下选项：

- **North America（北美）**：适用于在美国或加拿大注册的账户。使用 `https://openapi-us.growatt.com/`
- **Australia/New Zealand（澳大利亚/新西兰）**：适用于在澳大利亚或新西兰注册的账户。使用 `https://openapi-au.growatt.com/`
- **China（中国）**：适用于在中国注册的账户。使用 `https://openapi-cn.growatt.com/`
- **Other regions（其他区域）**：适用于除上述地区之外全球所有位置的默认选项。使用 `https://openapi.growatt.com/`
- **SMTEN server（SMTEN 服务器）**：适用于 SMTEN 品牌系统。使用 `http://server.smten.com/`
- **Era server (Atess Power)（Era 服务器）**：适用于 Atess Power 系统。使用 `http://ess-server.atesspower.com/`

为您的账户所在位置选择正确的服务器区域可以提高数据收集的可靠性和性能。

## 身份验证

该集成支持两种身份验证方法：

- **用户名和密码**：使用您的 Growatt 账户凭据进行身份验证。
- **API 令牌**：使用 API 令牌进行身份验证。这是 Growatt 官方支持的方法，提供更好的安全性、更多功能和更高的稳定性。目前并非所有逆变器型号都受支持——请查看下方的**兼容性**部分以确认您的逆变器是否受支持。

### 获取 API 令牌

您可以通过网页界面或 ShinePhone 移动应用生成 API 令牌。

{% details "通过网页界面生成 API 令牌" %}

1. 在 [Growatt 服务器](https://server.growatt.com/)上登录您的 Growatt 账户。
2. 导航至 **Settings** > **Account Management** > **API Key**。
3. 选择 **Generate** 或 **Retrieve** 以获取您的 API 令牌。
4. 复制该令牌，并在 Home Assistant 的集成设置中使用它。

{% enddetails %}

{% details "通过 ShinePhone 移动应用生成 API 令牌" %}

1. 从 [App Store (iOS)](https://apps.apple.com/us/app/shinephone/id1500039308) 或 [Google Play Store (Android)](https://play.google.com/store/apps/details?id=com.growatt.shinephone) 下载并安装 **ShinePhone** 应用。
2. 使用您的账户管理员用户名登录（访客账户无法生成 API 令牌）。
3. 前往 **Me** 标签页。
4. 选择您的用户名。
5. 选择 **API Token**。
6. 选择 **Reopen** 以生成新的 API 令牌。
7. 复制该令牌，并在 Home Assistant 的集成设置中使用它。

{% enddetails %}

### 兼容性

#### 经典 API

使用用户名和密码身份验证时，Growatt 集成使用与 ShinePhone 应用相同的 API。因此，如果您的逆变器可以通过 ShinePhone 应用进行控制，Growatt 集成也可以访问相同的数据。

#### API 令牌

目前以下逆变器支持使用 API 令牌进行身份验证。若要使集成支持更多型号，这些型号必须首先被 [Growatt Python 库](https://github.com/indykoning/PyPi_GrowattServer)支持。

**MIC 600-3300TL-X 系列**：600TL-X、750TL-X、800TL-X、1000TL-X、1500TL-X、2000TL-X、3000TL-X、3300TL-X

**MIN 2500-6000TL-X 系列**：2500TL-X、3000TL-X、3600TL-X、4200TL-X、4600TL-X、5000TL-X、6000TL-X

**MIN 2500-6000TL-XE 系列**：2500TL-XE、3000TL-XE、3600TL-XE、4200TL-XE、4600TL-XE、5000TL-XE、6000TL-XE

**MIN 2500-6000TL-XH 系列**：2500TL-XH、3600TL-XH、4200TL-XH、4600TL-XH、5000TL-XH、6000TL-XH

**MIN 2500-6000TL-XA 系列**：2500TL-XA、3000TL-XA、3600TL-XA、4200TL-XA、4600TL-XA、5000TL-XA

**MIN 3000-7600TL-XH US 系列**：3000TL-XH US、3800TL-XH US、5000TL-XH US、6000TL-XH US、7600TL-XH US、8200TL-XH US、9000TL-XH US、10000TL-XH US、11400TL-XH US

**MOD 3-10KTL3-XH 系列**：3000TL3-XH、4000TL3-XH、5000TL3-XH、6000TL3-XH、7000TL3-XH、8000TL3-XH、9000TL3-XH、10KTL3-XH

**MID 11-30KTL3-XH 系列**：11KTL3-XH、12KTL3-XH、13KTL3-XH、15KTL3-XH、17KTL3-XH、20KTL3-XH、25KTL3-XH、30KTL3-XH

**SPH 3000-6000 系列**：SPH 3000、SPH 3600、SPH 4000、SPH 4600、SPH 5000、SPH 6000

**SPH 3000-6000TL BL-UP 系列**：SPH 3000 TL3 BL-UP、SPH 3600 TL3 BL-UP、SPH 4000 TL3 BL-UP、SPH 4600 TL3 BL-UP、SPH 5000 TL3 BL-UP、SPH 6000 TL3 BL-UP

**SPH 10000TL-X 系列**：SPH 10000TL-X

**SPH 4000-10000TL3 BH 系列**：SPH 4000TL3 BH、SPH 5000TL3 BH、SPH 6000TL3 BH、SPH 7000TL3 BH、SPH 8000TL3 BH、SPH 10000TL3 BH

**SPH 4000-10000TL3 BH-UP 系列**：SPH 4000TL3 BH-UP、SPH 5000TL3 BH-UP、SPH 6000TL3 BH-UP、SPH 7000TL3 BH-UP、SPH 8000TL3 BH-UP、SPH 10000TL3 BH-UP

**SPH 3000-6000TL BL-US 系列**：SPH 3000TL BL-US、SPH 4000TL BL-US、SPH 5000TL BL-US、SPH 6000TL BL-US

## 已知限制

### 用户名/密码身份验证的速率限制

经典 API（用户名/密码身份验证）有严格的速率限制，如果超出这些限制，您的账户可能会被锁定长达 24 小时。为避免此问题，请使用以下选项之一：

- **选项 1：您的逆变器支持 API 令牌**：改用令牌身份验证，因为它使用的是没有此限制的 Growatt 官方 V1 API。
- **选项 2：您的逆变器不支持 API 令牌**：避免所有不必要的集成重新加载，因为重新加载会触发通过 Growatt 经典 API 的重新登录。

## 逆变器控制

使用 API 令牌身份验证时，该集成提供额外的控制实体：

{% important %}
这些控制会直接修改您逆变器的运行设置。只有在您了解这些设置对系统的影响时才更改这些值。不正确的设置可能会损坏您的电池、降低系统效率或使保修失效。使用风险自负。
{% endimportant %}

### 数字（number）

- **Charge power（充电功率）**
  - **描述**：以百分比设置充电功率（0-100%）
- **Charge stop SOC（充电停止 SOC）**
  - **描述**：设置应停止充电的荷电状态（0-100%）
- **Discharge power（放电功率）**
  - **描述**：以百分比设置放电功率（0-100%）
- **Discharge stop SOC（放电停止 SOC）**
  - **描述**：设置应停止放电的荷电状态百分比（0-100%）

### 开关（switch）

- **AC charge（交流充电）**
  - **描述**：启用或禁用交流充电

{% include integrations/actions.md %}

## 示例

### 低谷时段充电计划

在电价便宜的时段（例如午夜至早上 6 点）为电池充电：

```yaml
action: growatt_server.update_time_segment
data:
  device_id: "YOUR_MIN_DEVICE_ID"
  segment_id: 1
  batt_mode: "battery_first"
  start_time: "00:00"
  end_time: "06:00"
  enabled: true
```

{% note %}
请记住同时设置 **Charge power** 数字实体（0-100%），以控制该时间段内的充电功率。
{% endnote %}

### 高峰时段输出计划

在电价昂贵的时段（例如下午 4 点至晚上 8 点）将电池电力输出至电网：

```yaml
action: growatt_server.update_time_segment
data:
  device_id: "YOUR_MIN_DEVICE_ID"
  segment_id: 2
  batt_mode: "grid_first"
  start_time: "16:00"
  end_time: "20:00"
  enabled: true
```

{% note %}
请记住同时设置 **Discharge power** 数字实体（0-100%），以控制该时间段内的放电功率。
{% endnote %}

### 白天家庭优先计划

在典型使用时段（例如早上 6 点至晚上 10 点）优先满足家庭用电：

```yaml
action: growatt_server.update_time_segment
data:
  device_id: "YOUR_MIN_DEVICE_ID"
  segment_id: 3
  batt_mode: "load_first"
  start_time: "06:00"
  end_time: "22:00"
  enabled: true
```

### 读取当前 TOU 配置

检查您当前的时间段设置：

```yaml
action: growatt_server.read_time_segments
data:
  device_id: "YOUR_MIN_DEVICE_ID"
```

### 写入 SPH 交流充电时间

在 SPH 逆变器上配置充电行为和两个充电时段：

```yaml
action: growatt_server.write_ac_charge_times
data:
  device_id: "YOUR_SPH_DEVICE_ID"
  charge_power: 100
  charge_stop_soc: 95
  mains_enabled: true
  period_1_start: "00:00"
  period_1_end: "06:00"
  period_1_enabled: true
  period_2_start: "12:00"
  period_2_end: "14:00"
  period_2_enabled: false
```

### 读取 SPH 交流放电时间

从 SPH 逆变器读取当前的放电时段：

```yaml
action: growatt_server.read_ac_discharge_times
data:
  device_id: "YOUR_SPH_DEVICE_ID"
```

## 数据更新

**Growatt** 集成每 5 分钟从 Growatt 云端{% term polling "polling 轮询" %}一次数据。

## 故障排除

### API 令牌身份验证显示 "No plant found" 错误

如果您在使用 API 令牌身份验证时收到 "No plant found" 错误，但用户名/密码身份验证工作正常，则问题通常与 API 令牌的创建方式有关。

有用户报告通过网页界面生成的 API 令牌无法正常工作，而在 ShinePhone 移动应用中生成的令牌则工作正常。

请尝试以下步骤：

1. 改用 **ShinePhone 移动应用**（而非网页界面）生成新的 API 令牌。
2. 在 Home Assistant 中重新配置 Growatt 集成以使用新的 API 令牌。有关通过移动应用生成和使用令牌的详细说明，请参见上方的**获取 API 令牌**部分。
### 账户被锁定或身份验证失败

如果您遇到身份验证失败或账户被锁定的情况：

1. **接受新的条款和条件**：打开 ShinePhone 移动应用并使用您的 Growatt 账户登录。在集成能够成功访问您的账户之前，您可能需要接受更新后的条款和条件。

2. **因速率限制导致账户被锁定**：如果您使用的是用户名/密码身份验证，且您的账户因速率限制而被锁定：
   - 等待锁定时间结束（最长 24 小时）。
   - 如果您的逆变器受支持，请考虑改用 API 令牌身份验证。
   - 避免频繁重新加载集成，因为这可能触发速率限制。

3. **在 Home Assistant 重启期间防止账户被锁定**：
   - 如果您经常遇到账户锁定，请在重启 Home Assistant 之前暂时禁用该集成。
   - 禁用方法：前往 {% my integrations title="**Settings** > **Devices & services**" %}，选择 Growatt 集成，点击三个点 {% icon "mdi:dots-vertical" %} 菜单，然后选择 **Disable**。
   - 在 Home Assistant 完全重启后再重新启用。

### 启用调试日志

为帮助诊断问题，请启用调试日志：

1. 将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中：

   ```yaml
   logger:
     logs:
       homeassistant.components.growatt_server: debug
   ```

2. 重启 Home Assistant。
3. 尝试设置或重新加载该集成。
4. 在 {% my logs title="**Settings** > **System** > **Logs**" %} 下查看日志。

有关调试日志的更多信息，请参阅[调试日志和诊断](/home-assistant/docs/configuration/troubleshooting/#debug-logs-and-diagnostics)。

### 报告问题

如果您遇到无法通过上述故障排除步骤解决的集成问题：

1. 为该集成启用[调试日志](/home-assistant/docs/configuration/troubleshooting/#debug-logs-and-diagnostics)。
2. 在 {% my integrations title="**Settings** > **Devices & services**" %} 中重新加载该集成：选择 **Growatt**，打开三个点菜单 {% icon "mdi:dots-vertical" %}，然后选择 **Reload**。
3. 等待问题出现，或尝试重现该问题。
4. 从 {% my logs title="**Settings** > **System** > **Logs**" %} 下载日志。
5. 如果可能，还请下载该集成的[诊断](/home-assistant/integrations/diagnostics)数据。
6. 在 GitHub 上[报告该问题](https://github.com/home-assistant/core/issues)，内容包括：
   - 调试日志
   - 诊断数据
   - 您的逆变器型号
   - 截图
   - 对问题的清晰描述
   - 重现该问题的步骤

提供调试日志将有助于更快地解决您的问题。

## 移除集成

{% include integrations/remove_device_service.md %}
