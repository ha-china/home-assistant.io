---
description: 有关如何通过 My Renault 服务将您的 Renault、Dacia 或 Alpine 车辆集成到 Home Assistant 的说明。
ha_release: 2021.8
ha_domain: renault
---

**Renault** {% term integration %} 集成通过 **My Renault** 云服务将您的 Renault、Dacia 或 Alpine 车辆连接到 Home Assistant。它使用与您手机上 My Renault 应用相同的账户。

例如，您可以：

- 在仪表盘上查看您车辆的电池电量、续航里程、充电状态和里程数。
- 在充电完成时收到通知。
- 在早上出门前预热或预冷车厢。
- 根据您的能源价格开始或停止充电，或设置电池充电限制。
- 追踪您车辆的位置。

## 支持的设备

该集成适用于已关联到 My Renault 账户的车辆。可用功能取决于车辆型号，某些功能需要订阅。以下型号已知可以正常工作：

- **Renault**：4 E-Tech、5 E-Tech、Arkana E-Tech、Austral、Captur II、Clio V、Espace VI、Master E-Tech、Megane IV、Megane E-Tech、Rafale、Scenic E-Tech、Symbioz、Twingo III Z.E.、Zoe
- **Dacia**：Bigster、Duster III、Sandero III、Spring
- **Alpine**：A290

其他已关联到 My Renault 账户的型号也可能正常工作。在这种情况下，集成会使用一组默认功能，并向日志写入一条消息。

## 前提条件

- 一个已关联您车辆的 My Renault 账户。如果您能在 My Renault 应用中看到您的车辆，集成就可以访问它。
- 您用于登录 My Renault 应用的电子邮件地址和密码。
- 如果您的 My Renault 账户开启了双因素认证，则需要能够访问接收验证码的电子邮箱收件箱。
- 对于远程控制功能，例如启动空调或充电，您的车辆可能需要有效的订阅，例如 _Pack EV Remote Control_ 或 _Pack Smart Navigation_。

{% include integrations/config_flow.md %}

如果您的 My Renault 账户开启了双因素认证，Home Assistant 会在您输入密码后要求输入验证码：

1. 如果注册了多个用于双因素认证的电子邮件地址，请选择要发送验证码的地址。
2. 输入 Renault 发送到该地址的**验证码**。

Home Assistant 随后会记住该设备，因此您无需在每次 Home Assistant 启动时都输入新的验证码。

如果您的电子邮件地址关联了多个 Kamereon 账户，Home Assistant 会要求您选择车辆所属的账户。如果只有一个账户，则会自动选择该账户。

{% configuration_basic %}
Locale:
  description: "您的国家/地区代码，例如 `fr_FR` 或 `en_GB`。请选择您的 My Renault 账户注册所在的国家/地区。"
Email:
  description: "您用于登录 My Renault 应用的电子邮件地址。"
Password:
  description: "您用于登录 My Renault 应用的密码。"
Verification code:
  description: "发送到您电子邮箱的验证码。仅当您的 My Renault 账户开启了双因素认证时才会要求输入。"
Account ID:
  description: "与您的车辆关联的 Kamereon 账户 ID。仅当您的电子邮件地址关联了多个账户时才会要求输入。"
{% endconfiguration_basic %}

集成条目以您脱敏后的电子邮件地址命名，例如 `e***@example.com`。关联到该账户的每辆车都会作为一个设备添加，以其车牌号命名。

要稍后更改区域设置、电子邮件地址或密码，请转到 {% my integrations title="**设置** > **设备与服务**" %}，选择 **Renault**，然后选择条目旁边的三个点 {% icon "mdi:dots-vertical" %} 菜单，并选择 **重新配置**。您必须选择相同的 Kamereon 账户。如果开启了双因素认证，Home Assistant 可能会要求输入新的验证码。

## 支持的功能

**Renault** 集成提供以下实体。您的车辆可用的实体取决于其型号、是纯电动、混合动力还是燃油车，以及您的订阅。集成只会为您的车辆支持的功能创建实体。

在设备页面上，**最低充电电量**和**目标充电电量**数字以及**充电模式**选择器显示在**配置**下方。**充电模式**、**HVAC SoC 阈值**、**上次电池活动**、**上次 HVAC 活动**、**上次位置活动**和**远程启动发动机代码**传感器显示在**诊断**下方。

### 二进制传感器

- **充电中**
  - **描述**：车辆是否正在充电
  - **适用于**：纯电动和插电式混合动力车辆
- **插头**
  - **描述**：充电线缆是否已插入
  - **适用于**：纯电动和插电式混合动力车辆
- **HVAC**
  - **描述**：空调是否正在运行
- **锁**
  - **描述**：车辆是已上锁还是已解锁
- **驾驶员车门**、**乘客车门**、**左后车门**、**右后车门**和**后备箱**
  - **描述**：每个车门或后备箱是否打开

### 按钮

- **启动空调**
  - **描述**：以 21°C 启动空调
  - **备注**：要使用其他温度或启动时间，请使用 [Start A/C](/home-assistant/actions/renault.ac_start/) 动作
- **开始充电**和**停止充电**
  - **描述**：开始或停止充电
  - **适用于**：纯电动和插电式混合动力车辆
- **闪烁车灯**
  - **描述**：闪烁车辆的车灯，例如用于在停车场找到车辆
- **鸣笛**
  - **描述**：鸣响车辆的喇叭

### 设备追踪器

- **位置**
  - **描述**：车辆最后已知的 GPS 位置

### 数字

- **最低充电电量**
  - **描述**：车辆保持的最低电池充电电量，范围为 15% 到 45%，步长为 5%
  - **适用于**：支持充电限制的纯电动和插电式混合动力车辆
- **目标充电电量**
  - **描述**：停止充电时的电池充电电量，范围为 55% 到 100%，步长为 5%
  - **适用于**：支持充电限制的纯电动和插电式混合动力车辆
  - **备注**：例如，80% 的目标有助于长期保持电池健康

### 选择器

- **充电模式**
  - **描述**：车辆插入充电线后的充电方式
  - **选项**：Always、Always charging、Schedule mode、Scheduled
  - **适用于**：纯电动和插电式混合动力车辆

### 传感器

- **电池**
  - **描述**：电池充电电量
  - **适用于**：纯电动和插电式混合动力车辆
- **电池续航**
  - **描述**：预估的电动续航里程
  - **适用于**：纯电动和插电式混合动力车辆
- **电池可用能量**
  - **描述**：电池中可用的能量
  - **适用于**：纯电动和插电式混合动力车辆
- **电池温度**
  - **描述**：电池的温度
  - **适用于**：纯电动和插电式混合动力车辆
- **充电状态**
  - **描述**：充电状态，例如 **Not charging**、**Waiting for planned charge**、**Charging** 或 **Charge ended**
  - **适用于**：纯电动和插电式混合动力车辆
- **充电模式**
  - **描述**：车辆中设置的充电模式：**Always**、**Delayed**、**Delegated** 或 **Scheduled**
  - **适用于**：纯电动和插电式混合动力车辆
- **充电功率**或**允许的充电功率**
  - **描述**：当前充电功率，或车辆接受的最大功率，取决于型号
  - **适用于**：纯电动和插电式混合动力车辆
- **充电剩余时间**
  - **描述**：充电完成前的剩余时间
  - **适用于**：纯电动和插电式混合动力车辆
- **插头状态**
  - **描述**：充电插头的状态，例如 **Unplugged** 或 **Plugged in**
  - **适用于**：纯电动和插电式混合动力车辆
- **燃油续航**
  - **描述**：预估的燃油续航里程
  - **适用于**：燃油车和混合动力车辆
- **燃油量**
  - **描述**：油箱中的燃油量
  - **适用于**：燃油车和混合动力车辆
- **里程数**
  - **描述**：车辆行驶的总距离
- **车外温度**
  - **描述**：车辆外部的温度
- **车内温度**
  - **描述**：车辆内部的温度。
  - **备注**：仅在车辆发送数据时更新，例如行程结束时，因此车辆停放时该值可能已过时。
- **HVAC SoC 阈值**
  - **描述**：远程启动空调所需的最低电池 <abbr title="state of charge">SoC</abbr>（百分比）
- **左前胎压**、**右前胎压**、**左后胎压**和**右后胎压**
  - **描述**：每个轮胎的胎压
- **远程启动发动机**
  - **描述**：上次远程启动发动机的状态
- **上次电池活动**、**上次 HVAC 活动**和**上次位置活动**
  - **描述**：车辆上次报告电池、空调或位置数据的时间
  - **备注**：这些实体[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)
- **远程启动发动机代码**
  - **描述**：上次远程启动发动机的代码
  - **备注**：此实体默认禁用

{% include integrations/actions.md %}

## Renault 自动化示例

Renault 集成让您可以在自动化中对车辆的状态做出反应并控制车辆。
以下是一些帮助您入门的示例。

{% include docs/paste_yaml_tip.md %}

### 自动化：充电完成时收到通知

当您的车辆完成充电时，向您的手机发送通知。请将示例中的实体 ID 替换为您车辆和手机的实体 ID。

- **触发器**：状态改变
  - **目标**：您车辆的**充电状态**传感器
  - **到**：Charge ended
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

{% details "充电完成时发送通知的 YAML 示例" %}

{% example %}
automation: |
  alias: "Notify when the car has finished charging"
  triggers:
    - trigger: state
      entity_id: sensor.reg_number_charge_state
      to: "charge_ended"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "Your car has finished charging."
{% endexample %}

{% enddetails %}

### 自动化：工作日早晨预热车厢

在工作日早上 7:30 以 19°C 启动空调，以便您离开时车厢保持舒适。要查找 YAML 示例所需的车辆 ID，请先在 UI 编辑器中选择车辆，然后切换到 YAML 模式。

- **触发器**：时间
  - **在时间**：`07:30:00`
  - **星期几**：星期一、星期二、星期三、星期四和星期五
- **动作**：Renault: Start A/C
  - **车辆**：`abcde1234567890abcde1234567890ab`
  - **温度**：`19`°C

{% details "工作日早晨预热车厢的 YAML 示例" %}

{% example %}
automation: |
  alias: "Pre-heat the car on weekday mornings"
  triggers:
    - trigger: time
      at: "07:30:00"
      weekday:
        - mon
        - tue
        - wed
        - thu
        - fri
  actions:
    - action: renault.ac_start
      data:
        vehicle: abcde1234567890abcde1234567890ab
        temperature: 19
{% endexample %}

{% enddetails %}

## 数据更新

**Renault** 集成通过 {% term polling "polling 轮询" %} Renault 服务器获取数据。车辆数据分为多个组，例如电池、位置和空调。集成平均每分钟发出一个请求，因此每个值大约每 N 分钟更新一次，其中 N 是您所有车辆的数据组总数。例如，如果您的车辆支持 6 个组，则每个值每 6 分钟更新一次。如果同一账户下有 2 辆这样的车辆，则每个值每 12 分钟更新一次。

这使集成保持在 Renault 服务器的请求限制之内。如果服务器仍然报告请求过多，集成会暂停更新 15 分钟，并继续显示最后已知的值。

集成还会每小时检查一次 My Renault 账户中的车辆列表。新车辆会自动添加，而您从账户中移除的车辆也会从 Home Assistant 中移除。

当您更改充电限制时，Home Assistant 会在 Renault 服务器确认之前立即显示新值。

## 已知限制

- 该集成依赖于 Renault 服务器和互联网连接。它无法直接连接到车辆。
- 某些功能需要订阅，例如 _Pack EV Remote Control_ 或 _Pack Smart Navigation_。
- 并非所有型号都提供所有功能。例如，许多新车型不提供喇叭、车灯和胎压功能，某些纯电动车辆无法远程停止充电。
- 双因素认证仅支持通过电子邮件发送的验证码。
- 添加到 My Renault 账户的车辆可能需要长达一小时才会出现在 Home Assistant 中。
- **启动空调**按钮始终使用 21°C。要使用其他温度，请使用 [Start A/C](/home-assistant/actions/renault.ac_start/) 动作。

## 故障排除

{% details "Home Assistant 要求您重新登录" %}

### 症状：Home Assistant 要求您重新认证 Renault 集成

**Renault** 显示在**设置** > **设备与服务**中的**需要注意**下方。某个动作、按钮、数字或选择器也可能显示 **The Renault login has expired, re-authenticate the Renault integration**，或者集成可能设置失败并显示 **Failed to log in to the Renault servers, re-authenticate the Renault integration**。

#### 描述

Renault 服务器不再接受存储的登录信息。例如，登录已过期、您在 My Renault 应用中更改了密码，或者您的账户开启了双因素认证。

#### 解决方法

1. 转到 {% my integrations title="**设置** > **设备与服务**" %}。
2. 在**需要注意**下方，在 **Renault** 卡片上选择**重新配置**。
3. 输入您的密码。
4. 如果 Home Assistant 要求，请选择要发送验证码的电子邮件地址，然后输入 Renault 发送给您的**验证码**。

{% enddetails %}

{% details "集成不断重试设置" %}

### 症状：集成设置失败并重试

Renault 集成显示设置失败并自动重试，并显示诸如 **Failed to connect to the Renault servers** 或 **Failed to retrieve vehicle details from the Renault servers** 之类的消息。

#### 描述

Home Assistant 无法访问 Renault 服务器，或者服务器无法返回您车辆的详细信息。这可能发生在 Renault 服务器维护期间。

#### 解决方法

1. 检查您的车辆是否显示在官方 My Renault 应用中。
2. 如果应用也有问题，请等待 Renault 服务器恢复可用。集成会自动重试。

{% enddetails %}

{% details "验证码不被接受" %}

### 症状：设置或重新认证期间双因素认证失败

在设置或重新认证集成时，Home Assistant 显示 **Invalid verification code**，或者设置因错误而停止。

#### 描述

验证码错误或已过期，或者 Renault 无法向您的账户发送验证码。

#### 解决方法

1. 如果 Home Assistant 显示 **Invalid verification code**，请检查 Renault 最新一封电子邮件中的验证码并重新输入。
2. 如果设置因 **Failed to connect** 或 **Unexpected error** 而停止，请重新开始设置或重新认证。Renault 会发送新的验证码。
3. 如果 Home Assistant 显示 **No email address is registered for two-factor authentication on your Renault account**，请在您的 My Renault 账户设置中为双因素认证添加一个电子邮件地址。

{% enddetails %}

{% details "设置期间未找到 Kamereon 账户" %}

### 症状：设置显示 Unable to find Kamereon account

在设置集成时，Home Assistant 显示 **Unable to find Kamereon account**。

#### 描述

与您的电子邮件地址关联的所有账户中，没有账户拥有详细信息完整的车辆。这可能发生在车辆刚刚添加到您的 My Renault 账户时，或者 Renault 服务器出现问题时。

#### 解决方法

1. 检查您的车辆是否显示在官方 My Renault 应用中。
2. 稍等片刻，然后再次尝试设置。

{% enddetails %}

{% details "账户访问被拒绝" %}

### 症状：设置失败，因为对 Kamereon 账户的访问被拒绝

Renault 集成设置失败，并显示 Renault 服务器拒绝访问 Kamereon 账户的消息。

#### 描述

Renault 服务器拒绝访问存储在 Home Assistant 中的 Kamereon 账户。Home Assistant 不会自动重试。

#### 解决方法

1. 检查您的车辆是否显示在官方 My Renault 应用中。
2. 转到 {% my integrations title="**设置** > **设备与服务**" %}，选择 **Renault**，然后选择条目旁边的三个点 {% icon "mdi:dots-vertical" %} 菜单，并选择**重新配置**。
3. 如果您需要使用另一个 Kamereon 账户，请移除该集成，然后使用该账户重新添加。

{% enddetails %}

{% details "Renault 账户已不存在" %}

### 症状：修复提示 Renault 账户已不存在

Home Assistant 显示一个修复项，提示您的 Renault 账户已不存在。

#### 描述

存储在 Home Assistant 中的 Kamereon 账户不再与您的车辆关联，例如在 Renault 将它们转移到新账户之后。

#### 解决方法

1. 转到 {% my repairs title="**设置** > **系统** > **修复**" %}。
2. 选择 Renault 修复项，并按照步骤选择新账户。

如果您已经通过新的 Renault 条目重新添加了车辆，修复项会要求您改为删除旧账户的条目。如果您的登录信息不再有效，Home Assistant 会先要求您重新认证。

{% enddetails %}

{% details "某些实体或按钮缺失" %}

### 症状：您车辆的实体比本页列出的少

[支持的功能](#supported-functionality)下列出的某些实体或按钮没有出现在您的车辆上。

#### 描述

集成只会为您的车辆型号和订阅所支持的功能创建实体。当 Renault 服务器报告某功能不受支持或访问被拒绝时，集成会跳过该功能并向日志写入一条消息。某些实体也默认禁用，还有一些显示在设备页面的**配置**或**诊断**下方，而不是与其他实体一起显示。

#### 解决方法

1. 检查该功能在 My Renault 应用中是否对您的车辆可用。
2. 在 My Renault 应用中检查您的订阅。
3. 要启用已禁用的实体，请转到 {% my integrations title="**设置** > **设备与服务**" %}，选择 **Renault**，选择您的车辆，然后选择 **+N 个已禁用的实体**。选择该实体，选择齿轮图标 {% icon "mdi:cog-outline" %}，开启**已启用**，然后选择**更新**。

{% enddetails %}

{% details "动作或按钮失败" %}

### 症状：动作或按钮显示错误

当您使用动作、按钮、数字或选择器时，Home Assistant 显示 **An unknown error occurred while communicating with the Renault servers**。

#### 描述

Renault 服务器拒绝了该命令。这通常发生在该功能对您的车辆型号或订阅不可用时，或者无法连接到车辆时。Renault 服务器返回的错误（例如 `err.func.wired.forbidden`）可在[调试日志](#reporting-an-issue)中查看。

如果错误提示 Renault 登录已过期，Home Assistant 会要求您重新认证。请参阅 [Home Assistant 要求您重新认证 Renault 集成](#symptom-home-assistant-asks-you-to-reauthenticate-the-renault-integration)。

当您更改充电限制时，也可能会收到电池电量（state of charge）数据当前不可用的错误。请等待下一次数据更新，然后重试。

#### 解决方法

1. 在 My Renault 应用中尝试相同的命令。
2. 如果在应用中有效但在 Home Assistant 中无效，请按照下述方式报告问题。

{% enddetails %}

{% details "新车辆未出现" %}

### 症状：您添加到账户的车辆缺失

您已将车辆添加到 My Renault 账户，但它没有出现在 Home Assistant 中。

#### 描述

集成每小时检查一次车辆列表。在 Renault 服务器上详细信息不完整的车辆会被跳过，直到其详细信息可用为止。

#### 解决方法

1. 等待最多一小时以进行下一次检查。
2. 要立即检查，请转到 {% my integrations title="**设置** > **设备与服务**" %} 并选择 **Renault**。然后选择条目旁边的三个点 {% icon "mdi:dots-vertical" %} 菜单，并选择**重新加载**。
3. 检查该车辆是否显示在官方 My Renault 应用中。

{% enddetails %}

### 报告问题

报告问题时，请包含调试日志和诊断数据：

1. 为 Renault 集成开启[调试日志记录](/home-assistant/docs/configuration/troubleshooting/#debug-logs-and-diagnostics)。
2. 重新加载集成，并等待问题再次出现。
3. 关闭调试日志记录。调试日志文件会自动下载。
4. 下载该集成或车辆的[诊断](/home-assistant/integrations/diagnostics/)数据。

## 移除集成

此集成遵循标准的集成移除流程。无需额外步骤。

{% include integrations/remove_device_service.md %}

### 移除您不再拥有的车辆

当您从 My Renault 账户中移除车辆时，Home Assistant 会在下一次每小时检查时或您重新加载集成时自动将其移除。

如果您从账户中移除了所有车辆，Home Assistant 会保留它们，因为空列表通常意味着 Renault 服务器出现问题。在这种情况下，请移除 Renault 集成。
