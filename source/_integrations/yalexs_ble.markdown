---
description: 将 Yale Access 蓝牙设备集成到 Home Assistant 的说明。
ha_release: 2022.9
ha_domain: yalexs_ble
---

将 [Yale Access](https://www.yalehome.com/us/en/products/smart-technology/yale-access) 蓝牙设备集成到 Home Assistant 中。

{% include integrations/config_flow.md %}

一旦 [Bluetooth](/home-assistant/integrations/bluetooth) 集成启用并正常工作，**Yale Access Bluetooth** {% term integration %} 将自动发现设备。

如果设备没有内置 Yale Access 模块，则必须安装一个才能与此 {% term integration %} 配合使用。

## 支持的设备

- YRD216（Yale Assure Lock Keypad with Physical Key）
- YRL216（Yale Assure Door Lever Lock with Push Button Keypad）
- YRD226（Yale Assure Lock Touchscreen Deadbolt with Physical Key）
- YRL226（Yale Assure Door Lever Lock Keypad）
- YRD256（Yale Assure Lock Keypad）
- YRD420（Yale Assure Lock 2）
- YRD450（Yale Assure Lock 2 Key Free）
- YUR/SSDL/1/SIL 和 MBK（Yale Unity Screen Door Lock - 澳大利亚）
- YUR/DEL/1/SIL 和 MBK（Yale Unity Entrance Lock - 澳大利亚）
- IES-D210W-G0（Yale Smart Safe）
- YRSM-1（Yale Smart Safe）
- ASL-05（August WiFi Smart Lock - 第 4 代）
- ASL-03（August Smart Lock Pro - 第 3 代）
- ASL-02（August Smart Lock Pro - 第 2 代）

## 有限支持的设备

这些设备不会发送更新，但可以上锁和解锁。

- MD-04I（Yale Conexis L1（需要 Yale Access 模块）、Yale Conexis L2）
- YRCB-490（Yale Smart Cabinet Lock）

## 死锁支持

某些 Yale 锁支持死锁功能（安全模式），可同时锁住内侧和外侧。所有锁都会暴露一个安全模式锁实体（entity）（初始为禁用状态），在已知锁支持此功能的情况下可以启用它。

## 故障排除

锁的操作需要建立对延迟高度敏感的加密连接。建议使用[高性能蓝牙适配器](/home-assistant/connectivity/bluetooth/#known-working-high-performance-adapters)或 [ESPHome 蓝牙代理](/home-assistant/connectivity/bluetooth/#remote-adapters-bluetooth-proxies)以获得稳定的运行效果。

## 推送更新

某些锁只有在存在活动的 HomeKit 配对时才会发送推送更新。如果您的锁没有发送推送更新，请确保它已使用 iOS 设备或 HomeKit 控制器 {% term integration %} 与 HomeKit 配对。同一 Home Assistant 实例上的锁不能同时通过 HomeKit Controller 和 Yale Access Bluetooth {% term integration %} 配对，因为两者会同时尝试访问该锁并导致失败。

一个简单的解决方法是在 Apple 家庭（Home）应用中创建一个新/第二个家庭，并将锁添加到该新家庭中。锁添加完成后，推送更新应会按预期进行。

或者，可以调用 `homeassistant.update_entity` 动作强制 {% term integration %} 更新锁的状态，或者启用始终连接选项。

{% include integrations/option_flow.md %}

如果锁不支持通过广播进行推送更新，或者您希望锁的操作响应更快，可以启用始终连接模式。始终连接会使锁通过蓝牙保持与 Home Assistant 的连接，这会消耗更多电量。

## 门传感器

必须在 Yale Access 应用中对锁进行校准，门传感器才能正常工作。如果门传感器状态未知或未更新，请尝试在应用中重新校准锁。

## 获取离线密钥

操作锁需要离线密钥和槽位号。这些凭据可以在多个位置找到，具体取决于锁的品牌和型号。

### Yale Access、Yale Home 或 August 云

如果配置的账户中已加载密钥，[Yale](/home-assistant/integrations/yale) 或 [August](/home-assistant/integrations/august) 云 {% term integration %} 可以自动配置离线密钥。您可能需要创建或使用一个对锁具有所有者级别访问权限的非主账户，因为并非所有账户都加载了密钥。如果加载云 {% term integration %} 时 Home Assistant 未发现该锁，请在发现锁后重新加载云 {% term integration %}。

如果离线密钥可以自动配置，系统将不会要求您输入密钥，{% term integration %} 应会自动添加、配置并运行。

大多数 Yale 品牌的锁可以使用云 {% term integration %} 获取离线密钥。访问 August 云获取密钥可能仅在锁购自同时销售两个品牌的市场时有效，其他市场应尝试使用 Yale 云。

### iOS - Yale Access 应用或 August 应用

只有在自动解锁（Auto-Unlock）已启用并至少使用过一次的情况下，iOS 应用才会将离线密钥保存到设备的文件系统中。密钥加载后可以禁用自动解锁。

- 使用 [iMazing](https://imazing.com/) 或 [iPhone Backup Extractor](https://www.iphonebackupextractor.com/)，找到 Yale Access 应用的备份文件。
- 在 Yale Access 应用的 `Library/Preferences` `.plist` 文件中查找，使用 `Xcode` 或任何二进制 `plist` 查看器找到包含 `key` 和 `slot` 值的文件。

### Android - Yale Access 应用或 August 应用

只有在自动解锁（Auto-Unlock）已启用并至少使用过一次的情况下，Android 应用才会将离线密钥保存到设备的文件系统中。密钥加载后可以禁用自动解锁。

需要 root 权限才能从 `/data/data/com.august.bennu/databases` 复制 `ModelDatabase.db`。复制后，您可以使用 [DB Browser for SQLite](https://sqlitebrowser.org/) 打开 `ModelDatabase.db`，导航到 `LockData` 表并找到 `offlineKeys` 列。在那里，您会找到一个包含 `key` 和 `slot` 属性的 JSON。

### Android - Yale Home

只有在自动解锁（Auto-Unlock）已启用并至少使用过一次的情况下，Android 应用才会将离线密钥保存到设备的文件系统中。密钥加载后可以禁用自动解锁。

需要 root 权限才能从 `/data/data/com.assaabloy.yale/databases` 复制 `ModelDatabase.sql`。复制后，您可以使用 [DB Browser for SQLite](https://sqlitebrowser.org/) 打开 `ModelDatabase.sql`，导航到 `LockData` 表并找到 `offlineKeys` 列。在那里，您会找到一个包含 `key` 和 `slot` 属性的 JSON。

## 故障排除

### 锁频繁需要重新认证

如果您使用来自经常用于操作锁的 iOS 或 Android 设备的密钥，您可能会发现密钥被轮换，集成无法再进行认证。如果您使用 [Yale](/home-assistant/integrations/yale) 或 [August](/home-assistant/integrations/august) 集成来保持密钥最新，可能需要重新加载集成以更新密钥。

为避免此问题，请在 Yale Home 或 August 应用中创建第二个所有者账户，在您的 iOS 或 Android 设备上登录一次，操作锁，然后退出该账户，从 Home Assistant 中移除 Yale 或 August 集成，并使用第二个所有者账户重新设置集成。这种方法可以避免此问题，因为不再有登录到第二个所有者账户的 iOS 或 Android 设备会意外轮换密钥。
