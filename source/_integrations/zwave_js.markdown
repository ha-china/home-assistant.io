---
description: 关于如何通过 Z-Wave JS 将 Z-Wave 集成到 Home Assistant 的说明。
featured: true
ha_release: '2021.2'
ha_domain: zwave_js
related:
  - docs: /connectivity/z-wave/
    title: 关于 Z-Wave
  - docs: /connect/zwa-2
    title: Home Assistant Connect ZWA-2 Z-Wave 适配器
  - docs: /docs/z-wave/controllers/
    title: 其他 Z-Wave 适配器
---

**Z-Wave** {% term integration %} 允许您通过 [Z-Wave JS](https://zwave-js.github.io/node-zwave-js/#/) 驱动程序从 Home Assistant 控制 Z-Wave 网络。

本页面介绍 **Z-Wave** 集成。要了解更多关于 Z-Wave 的信息，请参阅 [Z-Wave](/home-assistant/connectivity/z-wave/)。

## 入门指南

本节介绍如何搭建 Z-Wave 网络，以及如何将 Z-Wave 终端设备添加到该网络。

Home Assistant 中的 Z-Wave 网络包括以下元素：

- 一个 Z-Wave 适配器（例如 [Home Assistant Connect ZWA-2](/home-assistant/connect/zwa-2)）
- 一个 Z-Wave 服务器（例如 **Z-Wave JS** 应用（以前称为附加组件））
- 本 Z-Wave 集成
- Z-Wave 终端设备

### 使用 Z-Wave JS 应用搭建 Z-Wave 服务器

本节介绍如何在 Home Assistant 中使用 **Z-Wave JS** 应用搭建 Z-Wave 服务器。

有关搭建 Z-Wave 服务器的其他方式，请参阅[不使用 Z-Wave JS 应用搭建 Z-Wave 服务器](#setting-up-a-z-wave-server-without-using-the-z-wave-js-app)。

搭建好 Z-Wave 服务器后，您可以[向网络添加设备](#adding-a-new-device-to-the-z-wave-network)。

#### 前提条件

- 一个[受支持的 Z-Wave 适配器](/home-assistant/docs/z-wave/controllers/)。
  - 第一次使用？如需推荐，请参阅[购买建议部分](#which-z-wave-adapter-should-i-buy)。

#### 搭建 Z-Wave 服务器的步骤

1. 打开 Home Assistant 用户界面。
2. 将 Z-Wave 适配器插入运行 Home Assistant 的设备。
   - 大多数情况下，您的适配器会被自动识别。
   - 在对话框中，选择**推荐安装**。
     - 这将在 Home Assistant 服务器上安装 Z-Wave JS 应用。
   - 将设备添加到某个{% term area %}，然后选择**完成**。
   - 故障排除：如果您的适配器未被识别，请按照[这些步骤](#my-z-wave-adapter-isnt-recognized-automatically-during-setup)操作。

3. 等待安装完成。
4. 根据您的 Home Assistant 版本，系统可能会提示您输入网络安全密钥。
   - 如果您是第一次使用 Z-Wave，请将所有字段留空并选择**提交**。系统会为您生成网络安全密钥。
   - 如果此 Z-Wave 适配器已经与安全设备配对过，您需要输入之前使用的网络密钥作为 S0 网络密钥。S2 安全密钥会自动为您生成。
   - 请务必将这些密钥的备份保存在安全的地方，以防您需要将 Z-Wave 适配器移至其他设备。请将它们复制并粘贴到安全的地方。
5. 等待 Z-Wave JS 应用启动。
6. 安装完成后，将显示 Z-Wave 适配器的**设备信息**。
   - 您已成功安装 Z-Wave 集成和 Z-Wave JS 应用。
   - 您现在可以[向 Z-Wave 网络添加设备](/home-assistant/integrations/zwave_js/#adding-a-new-device-to-the-z-wave-network)。

{% note %}
虽然您的 Z-Wave 网状网络会永久存储在适配器上，但额外的元数据不会。当 Z-Wave 集成首次启动时，它会对整个 Z-Wave 网络进行询问（interview）。根据与 Z-Wave 适配器配对的设备数量，这可能需要一段时间。您可以通过手动唤醒电池供电的设备来加快此过程。大多数情况下，这需要按下这些设备上的按钮（请参阅其说明书）。无需将设备从网状网络中移除再重新添加。
{% endnote %}

### 向 Z-Wave 网络添加新设备

1. 在 Home Assistant 中，前往 {% my config_zwave_js title="**设置** > **连接** > **Z-Wave**" %}。
2. 选择**添加设备**。
   - Z-Wave 适配器现在处于包含（inclusion）模式。
3. 检查您的设备是否支持 SmartStart：
   - 在包装上查找 SmartStart 标签。
   - 找到二维码。它可能在包装上或设备本身上。
4. 根据您的设备是否支持 SmartStart，按照选项 1 或选项 2 中的步骤操作：
   - **选项 1：您的设备支持 SmartStart**：
     - 确保设备已关闭。
     - 选择**扫描二维码**并扫描设备上的二维码。
       - 故障排除：如果扫描不起作用（例如由于缺少 HTTPS），请从其他二维码读取器将二维码内容以文本形式粘贴，然后选择**提交**。
     - 如果设备支持 Z-Wave Long Range，系统会提示您选择网络类型。
       - **Long Range**：如果设备距离其他设备较远，或该位置过去曾出现连接问题。这也有助于延长电池寿命。
       - **Mesh**：如果您已有网状网络。添加它可以增强该网络的覆盖范围和可靠性。
       - 您随时可以移除设备并重新配对，以切换到另一种网络类型。
     - 打开设备并将其设置为包含模式。
       - 如果设备已经开启，您可能需要将其断电重启。
   - **选项 2：您的设备不支持 SmartStart**：
     - 将设备设置为包含模式。请参阅设备说明书了解具体操作方法。
     - 如果您的设备使用 S2 安全方式包含，系统可能会提示您输入随设备提供的 PIN 码。通常，此 PIN 码随文档提供，_并且_也印在设备本身上。有关安全包含的更多信息，请参阅[此部分](/home-assistant/connectivity/z-wave/#z-wave-security)。
5. 用户界面应确认设备已添加。稍等片刻（几秒到几分钟）后，实体也应会被创建。
6. 故障排除：如果适配器无法添加/找到您的设备，请取消包含过程。
   - 在某些情况下，先[移除](#removing-a-device-from-a-foreign-z-wave-network)设备（排除，exclusion）再添加可能会有帮助，即使该设备尚未添加到此 Z-Wave 网络。
   - 另一种方法是将设备恢复出厂设置。请参阅设备说明书了解具体操作方法。

**重要提示：**

1. **不要为了包含设备而移动 Z-Wave 适配器。** 移动适配器已无必要，并且会导致路由损坏。
2. **不要从 Z-Wave 适配器本身发起设备包含。** 这已不再受支持。

### 从当前 Z-Wave 网络中移除设备

在将设备与其他适配器一起使用之前，或者当您不再使用该设备时，请执行此操作。这会将设备从存储在适配器上的 Z-Wave 网络中移除。同时也会将该设备及其所有实体从 Home Assistant 中移除。如果设备仍与适配器配对，则无法将其加入新网络。

1. 在 Home Assistant 中，前往 {% my integrations title="**设置** > **设备与服务**" %}。
2. 选择 **Z-Wave** 集成。
   - 然后，选择您要移除的设备。
3. 在**设备信息**下，选择三点 {% icon "mdi:dots-vertical" %} 菜单，然后选择**删除**。
   - 这会打开一个包含移除设备选项的对话框。
4. 选择**移除正常工作的设备**。
   - Z-Wave 适配器现在处于排除（exclusion）模式。
5. 将您要移除的设备设置为排除模式。请参阅其说明书了解具体操作方法。
6. 用户界面应确认设备已移除，该设备及实体将从 Home Assistant 中移除。

### 从外部 Z-Wave 网络中移除设备

当您有一个仍与适配器配对的设备，但已无法访问该适配器时，请执行此操作。如果设备未从该适配器中排除，则无法将其加入新网络。此过程会将设备从之前适配器的网络中移除，使您可以将其与新适配器配对。

1. 在 Home Assistant 中，前往 {% my config_zwave_js title="**设置** > **连接** > **Z-Wave**" %}。
2. 选择**选项**。
3. 在**移除外部设备**旁边，选择**移除** > **开始排除**。
4. 将您要移除的设备设置为排除模式。请参阅其说明书了解具体操作方法。
5. 用户界面应确认设备已移除，该设备及实体将从 Home Assistant 中移除。

## 使用连接到 ESPHome 设备的 Z-Wave 适配器

您的 Z-Wave 适配器不必插在 Home Assistant 服务器上。它也可以连接到运行 [ESPHome](/home-assistant/integrations/esphome/) 的基于 ESP32 的设备，该设备会通过网络将 Z-Wave 流量传递给 Home Assistant。关于可用的设备，请参阅[将适配器放置在家中的其他位置](/home-assistant/connectivity/z-wave/#placing-your-adapter-elsewhere-in-your-home)。

### Home Assistant 如何发现连接到 ESPHome 设备的适配器

两个集成协同工作来发现适配器：

1. [ESPHome 集成](/home-assistant/integrations/esphome/)在您的网络上找到 ESPHome 设备。
2. 在您添加 ESPHome 设备后，它会告知 Home Assistant 有一个 Z-Wave 适配器连接到它。
3. 然后，Z-Wave 集成会将该适配器显示为已发现的设备。其名称格式为 **Network** _home ID_ **via** _ESPHome 设备名称_ **(ESPHome)**。

### 前提条件

- {% term "Home Assistant Operating System" %}。Z-Wave 集成只有在能够管理 Z-Wave JS 应用的情况下才能设置适配器。
  - 在其他安装类型上，将您自己的 [Z-Wave JS 服务器](#setting-up-a-z-wave-server-without-using-the-z-wave-js-app)连接到 `esphome://` 加上 ESPHome 设备的 IP 地址。例如：`esphome://192.168.1.50`。
    - 如果 ESPHome 设备使用 API 加密，请添加 `?key=` 加上其 URL 编码的加密密钥。例如：`esphome://192.168.1.50?key=YOUR_ENCRYPTION_KEY`。详情请参阅 [Z-Wave JS 文档](https://zwave-js.github.io/zwave-js/#/usage/esphome-connection)。
- 一台运行 ESPHome 并带有 [Z-Wave 代理](https://esphome.io/components/zwave_proxy/)组件的基于 ESP32 的设备。必须连接一个 Z-Wave 适配器。
  - 例如，插入 [Home Assistant Connect AUX-2](/home-assistant/connect/aux-2/) 的 Home Assistant Connect ZWA-2，或运行 Portable Z-Wave 的 Connect ZWA-2。
- 如果您已经在使用 Z-Wave，您的 Z-Wave 网络必须运行在 Z-Wave JS 应用上。
  - 如果您使用 Z-Wave JS UI，请先[迁移到 Z-Wave JS 应用](#migrating-from-z-wave-js-ui-to-the-z-wave-js-app)。
- 如果适配器上已有 Z-Wave 网络，请在更改适配器的连接方式之前[备份您的 Z-Wave 网络](#backing-up-your-z-wave-network)。

### 设置连接到 ESPHome 设备的 Z-Wave 适配器

1. 前往 {% my integrations title="**设置** > **设备与服务**" %}。
2. 在**已发现**下，找到 ESPHome 设备并选择**添加**。
   - 例如：您的 Connect ZWA-2 所插入的 Home Assistant Connect AUX-2，或运行 Portable Z-Wave 的 Connect ZWA-2。
   - 按照屏幕上的步骤将该设备添加到 ESPHome 集成。
   - 如果您已经添加了 ESPHome 设备，请跳过此步骤。
3. 继续 Z-Wave 适配器的设置：
   - 如果适配器已属于某个 Z-Wave 网络，则在添加 ESPHome 设备后会立即打开 Z-Wave 设置。
   - 否则，或者如果您关闭了该对话框，请等待 Z-Wave 适配器出现在**已发现**下，然后选择**添加**。其名称以 **(ESPHome)** 结尾。
4. 按照符合您情况的步骤操作：
   - 如果您尚未使用 Z-Wave，请选择**推荐安装**。
     - 然后按照[搭建 Z-Wave 服务器](#to-set-up-a-z-wave-server)的步骤操作，从第 3 步开始。
   - 如果您已经在使用其他适配器的 Z-Wave，则会打开**迁移到新适配器**对话框。选择**提交**。
     - Home Assistant 会备份旧适配器上的网络。
     - 收到提示时，拔下旧适配器并选择**提交**。
     - 结果：Home Assistant 将网络恢复到新适配器上。
   - 如果您将现有适配器移到了 ESPHome 设备上，请选择**推荐安装**。
     - 结果：Home Assistant 会确认迁移成功。您的 Z-Wave 设备和实体保持不变。

### Z-Wave JS 应用中的变化

当适配器连接到 ESPHome 设备时，Z-Wave JS 应用会通过网络而不是 USB 端口连接到它。Home Assistant 会为您完成此设置。您无需在应用中更改任何设置。

- 在应用的**配置**选项卡上，**设备**选项不再被设置。
- **Socket** 选项保存 ESPHome 设备的地址，例如 `esphome://192.168.1.50:6053`。
  - 如果 ESPHome 设备使用 API 加密，该地址还会包含加密密钥。
- 如果 ESPHome 设备的 IP 地址发生变化，Home Assistant 会自动更新 **Socket** 选项。
- 该应用一次只能连接一个适配器。要同时使用 USB 适配器和连接到 ESPHome 设备的适配器，您需要第二个 Z-Wave JS 服务器。

## 将 Z-Wave 网络迁移到新适配器

如果您已有 Z-Wave 网络并希望将其适配器更换为新适配器，请执行此操作。包含所有实体的 Z-Wave 集成将保留在 Home Assistant 中。新适配器会被添加到 Home Assistant 并与现有网络配对。

{% tip %}
您无法在同一个 Z-Wave JS 应用实例上同时运行两个 Z-Wave 适配器。如果您只想使用单个应用实例，则需要将网络迁移到新适配器。如果您想同时使用两个适配器，则需要第二个 Z-Wave JS Server 实例。您可以在单独的容器中运行这个额外的 Z-Wave JS Server 实例，或者在 Home Assistant 之外的另一个系统上运行 Z-Wave JS Server 或 Z-Wave JS UI。
{% endtip %}

### 前提条件

- Home Assistant 管理员权限

#### 设备特定的前提条件

{% details "从 500 系列适配器迁移" %}

在开始迁移之前，您需要将适配器更新到 SDK 6.61+

- 查看您的设备文档，了解是否可以更新以及如何更新。
- [Aeotec Z-Stick 5 的更新步骤](https://aeotec.freshdesk.com/support/solutions/articles/6000252294-z-stick-gen5-v1-02-firmware-update)。

{% enddetails %}

{% details "迁移到 Aeotec Z-Stick 10 Pro" %}

在开始迁移之前，请将 Z-Stick 10 Pro 的 Z-Wave 固件更新到 7.23.2 或更高版本。较旧的固件可能导致迁移失败，尤其是从 500 系列适配器迁移时。

- [Aeotec Z-Stick 10 Pro 的更新步骤](https://aeotec.freshdesk.com/support/solutions/articles/6000279576)。

{% enddetails %}

{% details "从 Nortek HUSBZB-1 适配器迁移" %}

没有简便的方法可以更新该设备。

- 您需要重新搭建一个新网络。
- 如果您熟悉焊接操作：
  - 一些用户报告称，他们能够通过[此更新步骤（需要焊接）](https://community.hubitat.com/t/guide-nortek-husbzb-1-nvm-backup-restore-and-updating-z-wave-firmware/48012)升级 **Nortek HUSBZB-1** 的固件。
  - 该过程非常复杂。很可能从头开始反而更快。

{% enddetails %}

### 将 Z-Wave 网络迁移到新适配器的步骤
1. 在 Home Assistant 中，前往 {% my config_zwave_js title="**Settings** > **Connectivity** > **Z-Wave**" %}。
2. 在 **Migrate adapter** 下，选择 **Migrate**。
3. 当 **Unplug your old adapter** 对话框出现时，拔下您的旧适配器。
   - 现在移除旧设备非常重要，因为它可能会干扰新设备。即使它可能不会立即报错，也可能会导致问题。
4. 连接新适配器。
5. 选择 **Submit**。
6. 在 **Select your Z-Wave device** 对话框中，选择您刚刚连接的 Z-Wave 适配器。
   - 通常，您可以选择连接到 USB 端口的设备。
   - 如果新适配器是通过网络连接的，请选择 **Use Socket**。然后，在 **Socket device path** 中输入其地址。
     - 对于连接到 ESPHome 设备的适配器，输入 `esphome://` 加上 ESPHome 设备的 IP 地址。Home Assistant 通常会自动找到这些适配器。详情请参阅[使用连接到 ESPHome 设备的 Z-Wave 适配器](#using-a-z-wave-adapter-connected-to-an-esphome-device)。
7. 选择 **Submit**。
   - 新适配器现在正在与您现有的 Z-Wave 网络配对。
   - 故障排除：如果迁移失败，可能是因为您误选了 **Use Socket**。如果您使用的是基于 USB 的控制器，请重新插入旧适配器，并等待网络重新加载。
     - 一旦旧适配器连接并且网络正常运行，请重复迁移步骤。
     - 这次请确保选择新的控制器（而不是 **Use Socket**）。
8. 迁移完成后，检查是否需要重命名适配器。如果您之前更改过名称，新适配器可能会保留旧适配器的名称。
   - 在左上角，选择返回按钮回到集成页面。
   - 在设备列表中，检查设备名称。
   - 要更改设备名称，请选择 {% icon "mdi:pencil" %} 按钮。

## 从 Z-Wave JS UI 迁移到 Z-Wave JS 应用

如果您一直在使用 Z-Wave JS UI 应用，可以迁移到 Z-Wave JS 应用，而无需重新配对您的设备。Z-Wave JS 应用是 Z-Wave JS UI 应用的后继者，提供更好的体验和更多功能。迁移过程包括安装 Z-Wave JS 应用，它会自动从 Z-Wave JS UI 应用接管。

### 前提条件

- Home Assistant 的管理员权限
- 您的 Z-Wave 网络当前由 Z-Wave JS UI 应用管理

### 安装必要的应用

1. 在 Home Assistant 中，前往 {% my supervisor_addon addon="core_zwave_js" title="**Settings** > **Apps** > **Z-Wave JS**" %}。
2. 通过选择 **Install** 安装 Z-Wave JS 应用。
   - 暂时不要启动该应用。
3. 安装必要的辅助应用：
   - 安装 [**Terminal & SSH** 应用](/home-assistant/common-tasks/os/#installing-and-using-the-ssh-app)，以便您可以在 Home Assistant 主机上运行命令。
   - 安装一个允许您在 Home Assistant 主机上上传和编辑文件的应用，例如 [**File Editor** 应用](/home-assistant/common-tasks/os/#installing-and-using-the-file-editor-app) 或 [**Studio Code Server** 应用](/home-assistant/common-tasks/os/#installing-and-using-the-studio-code-server-app)。

### 从 Z-Wave JS UI 下载备份

1. 打开 **Z-Wave JS UI** 网页界面，前往 **Store** 标签页。

   ![Z-Wave JS UI 网页界面中的 Store 标签页](/home-assistant/images/integrations/z-wave/z-wave-js-ui-store-tab.png)

2. 下载备份：
   - 在右下角，选择 **Download**。

   ![Z-Wave JS UI 网页界面中的 Download 按钮](/home-assistant/images/integrations/z-wave/z-wave-js-ui-download-backup.png)

3. 停止 **Z-Wave JS UI** 应用。

### 运行迁移脚本

1. 从 `https://gist.github.com/AlCalzone/eb0947a39a3ff91c053f259f0ac4efc3#file-migrate_to_zwave_js_app-sh` 下载迁移脚本 `.zip` 文件。
2. 解压 zip 文件并找到 `migrate_to_zwave_js_app.sh` 脚本。
3. 找到您从 Z-Wave JS UI 网页界面下载的备份文件。它应该是一个 `.zip` 文件。
4. 打开 Studio Code Server 或 SSH 应用。
5. 将备份文件和迁移脚本上传到一个临时文件夹，最好是 `/tmp` 文件夹。
6. 打开终端，然后使用 `cd /tmp` 导航到 `/tmp` 文件夹。

   ![在终端中导航到临时文件夹](/home-assistant/images/integrations/z-wave/z-wave-js-ui-migration-tmp-1.png)

7. 通过运行 `chmod +x ./migrate_to_zwave_js_app.sh` 使脚本可执行

   ![在终端中使脚本可执行](/home-assistant/images/integrations/z-wave/z-wave-js-ui-migration-run-chmod.png)

8. 运行 `./migrate_to_zwave_js_app.sh <backup-filename>`，然后按照屏幕上的说明操作：

   ![在终端中运行迁移脚本](/home-assistant/images/integrations/z-wave/z-wave-js-ui-migration-run-script.png)

### 重新配置 Z-Wave 集成以使用 Z-Wave JS 应用

1. 前往 {% my integrations title="**Settings** > **Devices & services**" domain="zwave_js" %}。
2. 选择三点 {% icon "mdi:dots-vertical" %} 菜单，然后选择 **Reconfigure**。

   ![重新配置 Z-Wave 集成](/home-assistant/images/integrations/z-wave/z-wave-js-ui-migration-reconfigure.png)

3. 选择 **Reconfigure the current adapter**。

   ![重新配置当前适配器](/home-assistant/images/integrations/z-wave/z-wave-js-ui-migration-reconfigure-adapter.png)

4. 根据您的控制器连接方式，您可能需要勾选或取消勾选 **Use the Z-Wave JS app** 复选框。
   - _选项 1：_ 如果您使用的是基于 USB 或基于 TCP 的控制器：
     - 勾选 **Use the Z-Wave JS app** 复选框。
     - 在下一步中，选择您的控制器并选择 **Submit**。

       ![重新配置当前适配器](/home-assistant/images/integrations/z-wave/z-wave-js-ui-migration-select-adapter-1.png)

   - _选项 2：_ 如果您使用的是 GPIO 模块，或者您的控制器没有出现在列表中：
     - 取消勾选 **Use the Z-Wave JS app** 复选框。
     - 输入您的 Z-Wave JS 应用的连接详情：
       - 在 **URL** 字段中，输入 `ws://core-zwave-js:3000`。

       ![重新配置当前适配器](/home-assistant/images/integrations/z-wave/z-wave-js-ui-migration-enter-url.png)

5. 删除您为迁移上传到 `/tmp` 文件夹的临时文件。
6. 完成！您的 Z-Wave JS 应用现在正在管理您的 Z-Wave 网络。您现在可以卸载 Z-Wave JS UI 应用。步骤请参阅[卸载应用](/home-assistant/common-tasks/os/apps/#uninstalling-an-app)。

## 在 Z-Wave JS 应用中覆盖适配器的射频区域

Z-Wave 设备使用的频率取决于您所在的区域。对于 700 和 800 系列适配器，此频率可以更改。终端设备的频率无法更改，因此您需要确保购买适合您所在区域的设备。

如果您使用的是 Z-Wave JS 应用，Home Assistant 会自动更改射频区域以匹配您所在的区域/国家。如有需要，您可以覆盖此设置。

### 前提条件

- Home Assistant 的管理员权限
- 您所有的 Z-Wave 设备都必须是为该区域指定的
- 注意：此步骤仅在您的适配器是[通过 Z-Wave JS 应用设置的](#to-set-up-a-z-wave-server)情况下适用

### 覆盖 Z-Wave 适配器的射频区域

1. 前往 {% my supervisor_addon addon="core_zwave_js" title="**Settings** > **Apps** > **Z-Wave JS**" %}。
2. 打开 **Configuration** 标签页。
3. 在 **Options** 部分，选择 **Radio Frequency Region**。
   - **Automatic** 会根据 {% my general title="**Settings** > **System** > **General**" %} 下定义的位置设置区域。
   - 对于支持 Long Range 的区域，如果适配器支持，它会使用 Long Range。
   - 如果您手动设置区域，请在可用的情况下选择 Long Range 选项之一：
     - **Europe (Long Range)** 或 **USA (Long Range)**。
   - 即使选择了 Long Range 选项，您仍然可以添加不支持 Long Range 的设备。
4. 要应用更改，请选择 **Save**。
   - 您的 Z-Wave 适配器现在已准备好与为您所选区域指定的设备通信。
5. 要恢复默认设置并使用 Home Assistant 定义的区域，请在 **Radio Frequency Region** 下选择 **Automatic**。

## 备份您的 Z-Wave 网络

建议在对 Z-Wave 网络进行任何重大更改之前创建备份。例如，在从一个适配器迁移到另一个适配器之前，或在重置适配器之前。备份会存储 Z-Wave 适配器的非易失性存储器（NVM），其中包含您的网络信息，包括已配对的设备。它以二进制文件的形式存储，您可以下载。

### 前提条件

- Home Assistant 的管理员权限

### 备份您的 Z-Wave 网络

1. 在 Home Assistant 中，前往 {% my config_zwave_js title="**Settings** > **Connectivity** > **Z-Wave**" %}。
2. 在 **Download backup** 下，选择 **Download**。
   - **结果**：备份文件被下载到您发起下载的设备上。
3. 完成！将备份文件存放在安全的地方，以备日后需要恢复 Z-Wave 网络时使用。

## 从备份恢复您的 Z-Wave 网络

您可以从备份恢复您的 Z-Wave 网络。

### 前提条件

- Home Assistant 的管理员权限
- 已下载[备份](#backing-up-your-z-wave-network)

### 从备份恢复 Z-Wave 网络

1. 在 Home Assistant 中，前往 {% my config_zwave_js title="**Settings** > **Connectivity** > **Z-Wave**" %}。
2. 在 **Restore from backup** 下，选择 **Restore**。
   - 选择您要从中恢复的备份。
   - **结果**：Z-Wave 网络正在恢复，属于该网络的设备应该会重新出现。

## 更新 Z-Wave 设备的固件

支持固件更新元数据命令类（Firmware Update Metadata Command Class）的适配器和设备允许您通过上传固件文件来更新固件。在这种情况下，您可以从 Home Assistant 中的设备页面启动固件更新。请参阅设备制造商的文档以找到相应的固件文件。一个例子是 [Zooz 的固件页面](https://www.support.getzooz.com/kb/article/1158-zooz-ota-firmware-files/)。

{% note %}
**固件更新导致设备损坏的风险**

固件更新可能会损坏您的 Z-Wave 设备。

- 在更新您的 Z-Wave 设备之前，请确保确实需要更新，并且您拥有与您的设备匹配的正确固件文件。
- 一旦您启动了更新过程，就不得中断更新过程，而应让它完成。

Home Assistant 和 Z-Wave JS 团队不对固件更新导致的任何设备损坏承担任何责任，并且如果您因固件更新而使设备无法使用，他们将无法为您提供帮助。
{% endnote %}

### 前提条件

- Home Assistant 的管理员权限
- 已从制造商网站下载固件文件

### 更新 Z-Wave 设备的固件

1. 在 Home Assistant 中，前往 {% my config_zwave_js title="**Settings** > **Connectivity** > **Z-Wave**" %}。
2. 选择 **Devices**。
   - 然后选择您要更新的设备。
3. 在 **Device info** 下，选择三点 {% icon "mdi:dots-vertical" %} 菜单，然后选择 **Update**。
4. 选择您之前下载到计算机的固件文件。
   - **注意：设备损坏的风险**
     - 请确保选择正确的固件文件。
       - 错误的固件文件可能会损坏您的设备。
     - 一旦您启动更新过程，就必须等待更新完成。
       - 中断的更新可能会损坏您的设备。
5. 选择 **Begin firmware update** 并等待其完成。

## 重置 Z-Wave 适配器

建议在重置设备之前备份您的 Z-Wave 网络。

- 适配器将忘记与其配对的所有设备。
- 该网络的所有 Z-Wave 设备都将从 Home Assistant 中移除。

- 如果重置时仍有设备与适配器配对，它们必须先经过剔除流程才能重新配对。
- 设备固件将保留在设备上。

### 前提条件

- Home Assistant 的管理员权限
- [备份您的 Z-Wave 网络](#backing-up-your-z-wave-network)
- [从网络中移除所有与您的适配器配对的设备](#removing-a-device-from-the-current-z-wave-network)。
  - 移除可以由任何适配器完成，而不仅仅是最初管理网络的那个适配器。理论上，这也可以在稍后进行。

### 重置 Z-Wave 适配器

1. 在 Home Assistant 中，前往 {% my integrations title="**Settings** > **Devices & services**" %}。
2. 选择 **Z-Wave** 集成。然后，选择控制器。
3. 在 **Device info** 下，选择三点 {% icon "mdi:dots-vertical" %} 菜单，然后选择 **Factory reset**。


    ![显示 Z-Wave 适配器设备面板的截图](/home-assistant/images/integrations/z-wave/z-wave-controller-commands.png)
4. 在设备信息页面上，检查 **Activity** 面板。当您看到状态实体变为不可用时，重置过程已完成。
   - 您现在可以拔下适配器，用它来启动一个新网络，或者将其转交给他人。
5. 如果您不再需要 Z-Wave 集成，可以将其从 Home Assistant 中[移除](#removing-z-wave-js-from-home-assistant)。

## 特殊的 Z-Wave 实体

Z-Wave 集成提供了几个特殊实体，其中一些可用于每个 Z-Wave 设备，另一些则根据设备而有条件地提供。

### 每个 Z-Wave 设备都可用的实体

1. **Node status** 传感器：此传感器显示给定 Z-Wave 设备的节点状态。该传感器[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。可用的节点状态在 [Z-Wave JS 文档](https://zwave-js.github.io/node-zwave-js/#/api/node?id=status)中有说明。它们可以用于状态更改自动化中。例如，在设备失效时 ping 它，或在它唤醒时刷新值。
2. **Ping** 按钮：可以按下此按钮来 ping 设备。它是 `zwave_js.ping` 动作的替代方案。
3. **Adapter/node statistics** 传感器：Z-Wave JS 收集[节点](https://zwave-js.github.io/node-zwave-js/#/api/node?id=quotstatistics-updatedquot)与[适配器](https://zwave-js.github.io/node-zwave-js/#/api/controller?id=quotstatistics-updatedquot)之间通信的统计信息。这些统计信息可用于排查您环境中的射频问题。这些统计信息可在网络配置和设备信息面板中查看。但它们也可以作为默认禁用的传感器提供。

### 条件实体
1. **手动闲置通知**按钮：设备上具有闲置状态的任何通知命令类（Notification Command Class，CC）值都会有一个对应的按钮实体。当通知没有自动清除时，可以使用此按钮实体手动将其闲置。一个设备可以有多个通知 CC 值，例如一个用于检测烟雾，一个用于检测一氧化碳。

## 仅在 UI 中可用的功能

## Child devices

Some Z-Wave devices with several channels, such as a double wall switch or a power strip, are added with [child devices](/docs/configuration/customizing-entities/#parent-and-child-devices) for their channels.
This happens when the device configuration in Z-Wave JS describes the channels of the device.
Depending on that description, each channel gets its own child device, or channels that belong together share one child device, such as the channels of one clamp of an energy meter.
Not every device with several channels gets child devices. If yours doesn't, all its channels' entities stay on the main device.

Home Assistant shows the entities of a child device with the name of the parent device in front.
To tell the channels apart, you can [rename a child device](/docs/configuration/customizing-entities/#renaming-a-device), for example to `Lamp`, or [assign it its own area](/docs/organizing/areas/#to-assign-a-device-to-an-area).
When a child device has its own area, Home Assistant leaves out the name of the parent device.

## Features only available from the UI

所有这些功能都可以在 Z-Wave 集成配置面板或 Z-Wave 设备的设备面板中访问。

### 集成配置面板

以下功能可以从集成配置面板中访问：

![Z-Wave 集成配置面板](/home-assistant/images/integrations/z-wave/z-wave-integration-config-panel.png)

- **添加设备**：右下角的按钮。允许您预配置 SmartStart 设备，或启动将新设备添加到网络中的包含流程。

**我的网络**部分让您可以访问 Z-Wave 网络的设备和实体列表。

- **显示地图**：让您查看 Z-Wave 网络的可视化表示，显示设备以及它们之间的路由。这有助于排查网络中的问题。

- **选项** > **移除设备**：启动[从网络中移除外来设备](#removing-a-device-from-a-foreign-z-wave-network)的排除流程。这允许您移除仍与其他 Z-Wave 适配器配对的设备。
- **选项** > **发现并分配新路由**：发现适配器与设备之间的新路由。当设备或适配器移动到新位置，或者您的网络出现严重问题时，这会很有用。发现过程会产生大量网络流量，应谨慎使用。
- **[统计信息](https://zwave-js.github.io/node-zwave-js/#/api/controller?id=quotstatistics-updatedquot)**：提供适配器与其他设备之间通信的统计信息，帮助您排查网络的射频（RF）质量问题。
- **日志**：提供对 Z-Wave JS 日志的访问，有助于排查网络问题。
- **分析**：允许您选择加入或退出 Z-Wave JS 项目收集的遥测数据，以帮助开发人员和制造商做出明智决策。此遥测默认禁用，必须选择加入才能激活。
- **网络信息**：关于您的 Z-Wave 网络的元数据，例如 Home ID、服务器版本或服务器 URL。在排查网络问题或联系支持时，这些信息会很有帮助。
- **下载备份**：创建并[下载 Z-Wave 网络的备份](#backing-up-your-z-wave-network)。备份包含 Z-Wave 适配器的非易失性存储器（NVM），其中包括所有已配对的设备。建议在对 Z-Wave 网络进行任何重大更改（例如迁移到新适配器或重置适配器）之前创建备份。
- **从备份恢复**：[从您之前下载的备份文件恢复 Z-Wave 网络](#restoring-a-z-wave-network-from-backup)。这在迁移到新适配器时，或者在重置适配器后想要恢复网络时非常有用。
- **迁移适配器**：允许您[将 Z-Wave 网络迁移到新适配器](#migrating-a-z-wave-network-to-a-new-adapter)。

#### 关于网络信息

集成配置面板中的**网络信息**部分显示有关您的 Z-Wave 网络及其运行软件的元数据。在排查问题或联系支持时，这些信息非常有用。

- **Home ID**：分配给您的 Z-Wave 网络的唯一标识符。与您的网络配对的每个设备都共享此 ID。它可用于验证设备是否属于您的网络，或在寻求帮助时识别您的网络。
- **驱动版本**：在您的 Z-Wave JS 服务器上运行的 [Z-Wave JS 驱动](https://github.com/zwave-js/node-zwave-js)的版本。驱动是直接与 Z-Wave 适配器通信的核心库。
- **服务器版本**：在您的环境中运行的 [Z-Wave JS 服务器](https://github.com/zwave-js/zwave-js-server)的版本。服务器充当 Z-Wave JS 驱动与 Home Assistant 之间的桥梁。
- **服务器 URL**：Home Assistant 用于连接到您的 Z-Wave JS 服务器的 WebSocket URL，例如 `ws://homeassistant.local:3000`。当您需要验证或重新配置 Home Assistant 与 Z-Wave JS 服务器之间的连接时，这会很有用。

### 集成菜单

某些功能可以从集成本身的菜单中访问。由于它们并非 Z-Wave 特有，此处不再详细描述。
![Z-Wave 集成配置面板](/home-assistant/images/integrations/z-wave/z-wave-integration-menu.png)

- **[下载诊断信息](/home-assistant/docs/configuration/troubleshooting/#download-diagnostics)：**导出一个 JSON 文件，描述注册到此集成的所有设备的实体。

#### 网络设备

以下功能可以从网络上除适配器之外的任何 Z-Wave 设备的设备面板中访问：

![Z-Wave 设备面板](/home-assistant/images/integrations/z-wave/z-wave-device-info.png)

- **配置：**提供一种简便的方式来查找和更新设备的配置参数。虽然已有用于设置配置参数值的动作，但此 UI 有时对于一次性更改来说使用起来更快。
- **重新访谈：**强制设备再次经历访谈流程，以便 Z-Wave JS 能够发现其所有功能。如果您没有看到设备的所有预期实体，这会很有帮助。
- **重建路由：**发现适配器与设备之间的新路由。如果您认为设备出现了意外的延迟或射频（RF）问题，请使用此功能。在此过程中，设备的响应可能会变慢。
- **删除：**打开一个对话框，提供以下移除设备的选项：
   - 通过排除将其从网络中移除
   - 将故障设备从适配器中移除，但不将其从网络中排除
- **[统计信息](https://zwave-js.github.io/node-zwave-js/#/api/node?id=quotstatistics-updatedquot)：**提供此设备与适配器之间通信的统计信息，帮助您排查设备的射频（RF）问题。
- **更新：**使用手动上传的固件文件更新设备的固件。只有部分设备支持此功能（适配器以及具有固件更新元数据命令类的设备）。
- **下载诊断信息：**导出一个 JSON 文件，描述此特定设备的实体。

## 事件

会触发两种类型的事件：通知事件和值通知事件。您可以使用事件 {% my tools_events title="tools in Home Assistant" %} 工具并分别订阅 `zwave_js_notification` 或 `zwave_js_value_notification` 事件来测试会收到哪些事件。一旦您了解了事件数据的样子，就可以用它来创建自动化。

### 节点事件（Notification）

有关通知事件数据的说明，请查看 [Z-Wave JS 通知事件文档](https://zwave-js.github.io/node-zwave-js/#/api/node?id=quotnotificationquot)。这些事件以 `zwave_js_notification` 事件类型触发。

通知事件数据可用于触发自动化，既可以在自动化 UI 中，也可以在 YAML 中通过事件平台使用。通过在[工具](/home-assistant/docs/tools/dev-tools/#listening-to-events)中订阅 zwave_js_notification 事件来查看事件的详细信息。

```yaml
# Fires whenever the lock is unlocked by the keypad.
triggers:
  - trigger: event
    event_type: zwave_js_notification
    event_data:
      node_id: 14
      event_label: "Keypad unlock operation"
```

#### 通知命令类（Notification Command Class）

这些是使用通知命令类的设备触发的通知事件。下面示例中的 `parameters` 属性是可选的，当包含该属性时，属性中的键会因事件而异。

```json
{
    "domain": "zwave_js",
    "node_id": 1,
    "endpoint": 0,
    "home_id": "974823419",
    "device_id": "ad8098fe80980974",
    "command_class": 113,
    "command_class_name": "Notification",
    "type": 6,
    "event": 5,
    "label": "Access Control",
    "event_label": "Keypad lock operation",
    "parameters": {"userId": 1}
}
```

#### 多级开关命令类（Multilevel Switch Command Class）

这些是使用多级开关命令类的设备触发的通知事件。其中包括开始级别变化和停止级别变化的事件。这些事件通常用于像 Aeotec Nano Dimmer 这样带有外部开关的设备，以响应长按按钮。

##### 开始级别变化

```json
{
    "domain": "zwave_js",
    "node_id": 1,
    "endpoint": 0,
    "home_id": 974823419,
    "device_id": "2f44f0d4152be3123f7ad40cf3abd095",
    "command_class": 38,
    "command_class_name": "Multilevel Switch",
    "event_type": 4,
    "event_type_label": "label 1",
    "direction": "up"
},
```

##### 停止级别变化

```json
{
    "domain": "zwave_js",
    "node_id": 8,
    "endpoint": 0,
    "home_id": 3803689189,
    "device_id": "2f44f0d4152be3123f7ad40cf3abd095",
    "command_class": 38,
    "command_class_name": "Multilevel Switch",
    "event_type": 5,
    "event_type_label": "label 2",
    "direction": null
},
```

#### 入口控制命令类（Entry Control Command Class）

这些是使用入口控制命令类的设备触发的通知事件。

```json
{
    "domain": "zwave_js",
    "node_id": 1,
    "endpoint": 0,
    "home_id": "974823419",
    "device_id": "ad8098fe80980974",
    "command_class": 111,
    "command_class_name": "Entry Control",
    "event_type": 6,
    "event_type_label": "label 1",
    "data_type": 5,
    "data_type_label": "label 2",
    "event_data": "555"
}
```

### 场景事件（Value Notification）

值通知用于无状态值，例如 `Central Scenes` 和 `Scene Activation`。这些事件以 `zwave_js_value_notification` 事件类型触发。

值通知示例：

```json
{
    "domain": "zwave_js",
    "node_id": 1,
    "home_id": "974823419",
    "endpoint": 0,
    "device_id": "ad8098fe80980974",
    "command_class": 91,
    "command_class_name": "Central Scene",
    "label": "Event value",
    "property": "scene",
    "property_name": "scene",
    "property_key": "001",
    "property_key_name": "001",
    "value": "KeyPressed",
    "value_raw": 0
}
```

### 值更新事件

由于某些设备不遵循 Z-Wave 规范，存在设备发送了值更新但 Home Assistant 中未检测到状态变化的情况。为弥补这一差距，可以监听 `zwave_js_value_updated` 事件，以捕获受影响实体接收到的任何值更新。此事件**按设备和按实体域启用**，并且这些实体的 `assumed_state` 将被设置为 `true`。此更改会影响这些实体的 UI 外观；如果您希望 UI 与未将 `assumed_state` 设置为 `true` 的同类型其他实体一致，可以通过[实体自定义](/home-assistant/integrations/homeassistant/#assumed_state)覆盖该设置。

以下设备目前支持此事件：

| 品牌            | 型号                             | 实体域        |
| --------------- | -------------------------------- | ------------- |
| Vision Security | ZL7432 In Wall Dual Relay Switch | `switch`      |

值更新示例：

```json
{
    "node_id": 4,
    "home_id": "974823419",
    "device_id": "ad8098fe80980974",
    "entity_id": "switch.in_wall_dual_relay_switch",
    "command_class": 37,
    "command_class_name": "Switch Binary",
    "endpoint": 0,
    "property": "currentValue",
    "property_name": "currentValue",
    "property_key": null,
    "property_key_name": null,
    "value": 0,
    "value_raw": 0
}
```

当需要获取新状态时，可以使用此事件触发值的刷新。以下是一个自动化示例：

```yaml
triggers:
  - trigger: event
    event_type: zwave_js_value_updated
    event_data:
      entity_id: switch.in_wall_dual_relay_switch
actions:
  - action: zwave_js.refresh_value
    data:
      entity_id:
        - switch.in_wall_dual_relay_switch_2
        - switch.in_wall_dual_relay_switch_3
```

<a id="automations"></a>
<a id="zwave_jsvalue_updated"></a>
<a id="zwave_jsvalue_updated-trigger"></a>
<a id="zwave_jsevent"></a>
<a id="zwave_jsevent-trigger"></a>

{% include integrations/triggers.md %}

{% include integrations/conditions.md %}

{% include integrations/actions.md %}

## 不使用 Z-Wave JS 应用设置 Z-Wave 服务器

如果您使用的是 Home Assistant Container，或者不想使用内置的 Z-Wave JS 应用，则需要自行运行 Z-Wave JS Server，Z-Wave 集成将连接到该服务器。

### 运行 [Z-Wave JS Server](https://github.com/zwave-js/zwave-js-server)

此应用程序提供您的 Z-Wave 适配器与 Home Assistant 之间的连接。Home Assistant Z-Wave 集成通过 WebSocket 连接连接到此服务器。您需要先运行此 Z-Wave JS 服务器，然后才能使用该集成。

有多种方式可以运行此服务器：
下图说明了选项 1 和选项 3，它们仅适用于 Home Assistant OS。

![安装选项 1 和 3 概览](/home-assistant/images/integrations/z-wave/z-wave-server-install-options-1-2.png)

**选项 1：官方 Z-Wave JS 应用，如上所述**

_此选项仅适用于 {% term "Home Assistant Operating System" %}（推荐的安装类型）安装。_

此应用（以前称为附加组件）只能通过 Home Assistant 中内置的 Z-Wave 控制面板进行配置。如果您按照标准的[安装流程](#setting-up-a-z-wave-server-using-the-z-wave-js-app)操作，那么您就是这样运行 Z-Wave JS 服务器的。

**选项 2：Z-Wave JS UI Docker 容器**

如果您正在运行 Home Assistant Container，这是推荐的方法。请参阅 [Z-Wave JS UI 文档](https://zwave-js.github.io/zwave-js-ui//#/getting-started/quick-start)了解操作说明。

此方法提供与 Z-Wave JS UI 应用相同的服务器应用程序和 UI。安装 Docker 镜像后，请确保在**设置**页面的 **Home Assistant** 部分中启用 **WS Server**。

**选项 3：自行运行 Z-Wave JS 服务器**

这被视为更复杂的使用场景。在这种情况下，您直接运行 Z-Wave JS Server 或 Z-Wave JS UI NodeJS 应用程序。安装和维护超出了本文档的范围。有关信息，请参阅 [Z-Wave JS 服务器](https://github.com/zwave-js/zwave-js-server)或 [Z-Wave JS UI](https://github.com/zwave-js/zwave-js-ui/) GitHub 仓库。

{% note %}
[受支持的 Z-Wave 适配器](/home-assistant/docs/z-wave/controllers/)。Z-Wave 适配器应连接到与 Z-Wave JS 服务器运行所在相同的主机。在 Z-Wave JS 服务器的配置中，您需要提供此适配器的路径。建议使用适配器路径的 `/dev/serial-by-id/yourdevice` 版本，以确保路径在重启后不会改变。最常见的已知路径是 `/dev/serial/by-id/usb-0658_0200-if00`。
{% endnote %}

{% note %}
**网络密钥**用于安全地连接到兼容设备。网络密钥由 32 个十六进制字符组成，例如 `2232666D100F795E5BB17F0A1BB7A146`（请勿使用此密钥，请随机选择一个）。没有网络密钥，启用了安全功能的设备将无法安全添加，也无法正常工作。您必须在 Z-Wave JS Server 的配置部分提供这些网络密钥。

对于新安装，Z-Wave JS 应用会自动为您生成唯一的默认密钥。

请务必将这些密钥的备份保存在安全的地方。您需要输入相同的密钥才能访问安全配对的设备。
{% endnote %}

### 在 Home Assistant 中安装和配置 Z-Wave 集成

一旦您的 Z-Wave JS 服务器启动并运行，您需要在 Home Assistant 中安装并配置该集成（如上所述）。

如果您运行的是 {% term "Home Assistant Operating System" %}，会出现一个对话框询问您是否要使用 Z-Wave JS 应用。如果您以任何其他方式运行 Z-Wave JS 服务器（包括使用 Z-Wave JS UI 应用），则必须取消勾选**使用 Z-Wave JS 应用**复选框。

如果您没有运行 Home Assistant OS，或者您取消了该复选框，系统会要求您输入 WebSocket URL（默认为 ws://localhost:3000）。在此处填写正确的（Docker）IP/主机名非常重要。例如，对于 Z-Wave JS UI 应用，这是 `ws://a0d7b954-zwavejs2mqtt:3000`。

## 常见问题：支持的设备和命令类
有关支持的设备列表，请参阅 [Z-Wave JS 设备数据库](https://devices.zwave-js.io/)。

虽然已支持大多数常见设备，但某些命令类（Command Class）尚未在 Z-Wave JS 中（完全）实现。您可以在[这里](https://github.com/zwave-js/node-zwave-js/issues/6)跟踪其状态。

您还可以在本页末尾查看 Home Assistant 会响应查询的 Z-Wave [命令类列表](#z-wave-command-classes-home-assistant-responds-to-when-queried)。

您还可以在[这里](https://github.com/home-assistant-libs/zwave-js-server-python/issues/56)跟踪 Z-Wave 集成的路线图。

## FAQ：安装与配置

### 我应该购买哪款 Z-Wave 适配器？

关于推荐的适配器，请参阅 [Z-Wave 适配器](/home-assistant/docs/z-wave/controllers/)。

### 为什么我（没有）被自动提示安装 Z-Wave？

某些 Z-Wave 适配器可以被自动发现，这可以简化 Z-Wave 的设置过程。以下设备已经过发现功能测试，可提供快速设置体验；但是，这些**并非** Z-Wave 支持的全部设备：

| 设备               | 标识符 | 供应商                                                                             |
| -------------------- | ---------- | ---------------------------------------------------------------------------------- |
| Aeotec Z-Stick Gen5+ | 0658:0200  | <https://aeotec.com/products/aeotec-z-stick-gen5/>                                 |
| Nortek HUSBZB-1      | 10C4:8A2A  | <https://www.nortekcontrol.com/products/2gig/husbzb-1-gocontrol-quickstick-combo/> |
| Zooz ZST10           | 10C4:EA60  | <https://www.getzooz.com/zooz-zst10-s2-stick/>                                     |
| Z-WaveMe UZB         | 0658:0200  | <https://z-wave.me/products/uzb/>                                                  |

其他设备也可能可被发现，但上表仅列出了已确认可被发现的设备。

### Zwavejs2Mqtt 或 Z-Wave JS to MQTT 应用怎么了？

Zwavejs2Mqtt 于 2022 年 9 月更名为 Z-Wave JS UI。两者是同义词，功能上没有任何区别。

### Z-Wave JS UI 应用怎么了？

**Z-Wave JS UI** 应用正在被逐步淘汰，因为其功能丰富的 UI 现已包含在 **Z-Wave JS** 应用中。**Z-Wave JS UI** 应用仍将在一段时间内继续获得支持，但建议用户切换到 **Z-Wave JS** 应用。

### 在 Z-Wave JS 应用中哪里可以查看安全密钥？

完成 Z-Wave 适配器的初始设置后，您可以在 Z-Wave JS 应用中查看安全密钥。前往 {% my supervisor_addon addon="core_zwave_js" title="**Settings** > **Apps** > **Z-Wave JS**" %} 并打开 **Configuration**（配置）选项卡。现在您可以看到三个 S2 密钥和 S0 密钥。网络安全密钥是一项旧版配置设置，与 S0 密钥相同。

## FAQ：故障排除主题

### 我遇到了问题，首先该做什么？

_许多_已报告的问题都是由系统 USB 端口引起的射频干扰造成的。这可能表现为多种情况，包括设备完全无法入网、设备无法安全入网、传感器数值错误（数据包损坏）、设备控制延迟或无法控制设备。

**建议所有用户使用 USB 延长线以防止此类干扰。** 在提交 issue 或在 Discord 上请求支持之前，请先尝试使用此类线缆。无论如何，这几乎总是我们会要求您采取的第一步故障排除措施。

在确保您使用了延长线之后，请重建网络路由。

这两个步骤的组合可以解决许多已报告的困难。

### 我的 Z-Wave 适配器在设置过程中未被自动识别

如果您的 Z-Wave 适配器没有自动出现在 **Discovered**（已发现）部分，请尝试手动添加：

1. 检查硬件：
   - 确保适配器已通电。
   - 确保您使用的线缆支持数据传输，而不仅是供电。
2. 前往 **{% my integrations title="Settings > Devices & services" %}**。
3. 在右下角，选择
  **{% my config_flow_start icon domain="zwave_js" %}** 按钮，然后选择 **Z-Wave**。
4. 按照屏幕上的说明完成设置。
5. 如果仍未被发现，请[检查是否存在干扰](#im-having-a-problem-what-to-do-first)。

### 我有一个 Aeotec Gen5 适配器，但在我的 Raspberry Pi&nbsp;4 上无法被检测到？

第一代 Gen5 适配器在插入 Pi&nbsp;4（可能还有其他系统）时存在一个已知缺陷。Aeotec 发布了 Gen5+ 加密狗来修正此缺陷。Gen5 用户可以将适配器插入 USB&nbsp;2.0 集线器来解决此问题。

更详细的信息可以在这篇[社区帖子](https://community.home-assistant.io/t/sticky-aeotec-z-stick-gen5-raspberry-pi4/218405)中找到，其中还介绍了一种无需集线器的硬件改装方法。

### 我在 Home Assistant 中没有看到为我的设备创建的任何实体

只有在节点就绪（访谈完成）之后才会创建实体。另外请注意，某些设备（如按钮遥控器）不会创建任何实体，而只会在按下按钮时提供事件。请参阅事件部分，了解如何在自动化中处理这些事件。

如果您确定您的设备应该有实体但看不到它们（即使在重启 Home Assistant Core 之后），请在 [GitHub issue 跟踪器](https://github.com/home-assistant/core/issues)上就您的问题创建一个 issue。

### 如果我手动控制设备，它不会在 Home Assistant 中自动更新状态

您的设备可能不会向适配器发送自动状态更新。虽然最好的建议是更新到较新的 Z-Wave Plus 设备，但也可以通过主动轮询（请求状态）来变通解决。

Z-Wave 不会定期自动轮询设备。轮询很快会导致网络拥塞，因此应非常谨慎地使用，并且只在必要时使用。

- 我们提供了 `zwave_js.refresh_value` 动作来手动轮询某个值，例如通过一个仅在同一房间有移动时才轮询该设备的自动化。

- Z-Wave JS 允许您按值配置定时轮询，您可以用它来保持某些值的更新。它还允许您在自动化中按需轮询单个值，如果可能的话，这应优先于盲目地一直轮询。

{% warning %}
轮询只应作为最后的手段使用。您必须谨慎使用它，并接受其对网络的负面影响。Z-Wave 是一种速度非常低的网络，轮询请求很容易淹没您的网络并降低命令的执行速度。
{% endwarning %}

### 我的设备被识别为 Unknown Manufacturer（未知制造商）和/或某些功能在 Z-Wave 集成中无法使用

当您的设备尚未完成访谈时，此信息尚不存在。因此请确保您的设备至少完成过一次访谈。

如果访谈已完成，则说明该设备在 Z-Wave JS 中还没有设备文件。与其他 Z-Wave 驱动程序不同，即使没有这样的文件，您的设备也很可能可以按预期工作。如果您的设备未得到完全支持，请考虑[贡献设备配置文件](https://zwave-js.github.io/node-zwave-js/#/config-files/contributing-files)。

### 如何获取当前网络状态的转储？

在尝试确定为什么某些功能未按预期工作，或在报告集成问题时，了解 Z-Wave JS 所看到的 Z-Wave 网络当前状态会很有帮助。要获取当前网络状态的转储，请按照以下步骤操作：

1. 前往 {% my integrations title="**Settings** > **Devices & services**" %}。
2. 选择 **Z-Wave** 集成。然后，选择三点 {% icon "mdi:dots-vertical" %} 菜单。
3. 从下拉菜单中，选择 **Download diagnostics**（下载诊断信息）。

### 如何访问 Z-Wave 日志？

#### 从 UI 启用和禁用 Z-Wave JS 日志记录

要启用 Z-Wave JS 日志记录：

1. 前往 Z-Wave 集成面板：{% my integration badge domain="zwave_js" %}
2. 在右上角，选择三点 {% icon "mdi:dots-vertical" %} 菜单，然后选择 **Enable debug logging**（启用调试日志记录）。
   - **结果**：集成、库以及可选的驱动程序（如果驱动程序日志级别尚未设置为 `verbose`、`debug` 或 `silly`）的日志级别将被设置为 `debug`，并且所有 Z-Wave JS 日志将被添加到 Home Assistant 日志中。
3. 如果您想更改日志级别，请在 Z-Wave 集成面板：{% my integration badge domain="zwave_js" %} 上，选择齿轮图标 {% icon "mdi:cog-outline" %}。
   - 选择 **Logs**（日志）选项卡，然后选择日志级别。

要禁用 Z-Wave JS 日志记录：

1. 前往 Z-Wave 集成面板：{% my integration badge domain="zwave_js" %}
2. 在右上角，选择三点 {% icon "mdi:dots-vertical" %} 菜单，然后选择 **Disable debug logging**（禁用调试日志记录）。
   - **结果**：集成、库和驱动程序的日志级别将被重置为其先前的值，并且 Home Assistant 前端会自动将在此期间生成的 Z-Wave 日志发送给您下载。

#### 在配置文件中或通过自动化启用和禁用 Z-Wave JS 日志记录

要启用 Z-Wave JS 日志记录，请将 `zwave_js_server` 的日志级别设置为 `debug`。这可以在 `configuration.yaml` 的 `logger` 部分中完成，也可以使用 `logger.set_level` 动作完成。当集成检测到日志级别已设置为 `debug` 时，如果级别尚未是 `verbose`、`debug` 或 `silly`，它还会将 Z-Wave JS 日志设置为 `debug`，并将这些日志包含在 Home Assistant 日志中。Z-Wave JS 日志可以在日志记录器名称 `zwave_js_server.server` 下找到。

要禁用 Z-Wave JS 日志记录，请将 `zwave_js_server` 的日志级别设置为高于 `debug` 的级别。这可以在 `configuration.yaml` 的 `logger` 部分中完成，也可以使用 `logger.set_level` 动作完成。Z-Wave JS 日志将不再包含在 Home Assistant 日志中，并且如果 Z-Wave JS 的日志级别是由集成更改的，它将自动恢复为其原始级别。

## 不支持的功能

本节列出了 Z-Wave 中可用但 Home Assistant 目前不支持的功能。

### 将适配器设置为学习模式以接收网络信息

在 Home Assistant 中，目前无法将 Z-Wave 控制器设置为学习模式以从另一个控制器接收网络信息。

### 使用[经典入网](/home-assistant/connectivity/z-wave/#classic-inclusion-versus-smartstart)将适配器加入/移出现有网络

管理空网络的 Z-Wave 控制器也可以加入另一个网络并在其中充当辅助控制器。但是，在 Home Assistant 中这是不可能的。Home Assistant 不允许 Z-Wave 控制器加入另一个网络，因为 Home Assistant 充当中央枢纽。

## Z-Wave 关联组

在 Home Assistant 中，仅实现了一个[关联组](/home-assistant/connectivity/z-wave/#association-group)：

- **Group 1**：这是一个仅包含一个设备的关联组。它在[恢复出厂设置](#resetting-a-z-wave-adapter)后使用，用于发送 **Device Reset Locally Notification**（本地设备重置通知）。

当 Home Assistant [重置 Z-Wave 适配器](#resetting-a-z-wave-adapter)时会使用此关联组。

在正常情况下，无需将设备添加到此组。

## 通过 Z-Wave 进行识别

其他 Z-Wave 设备可以通过发送以下 `Indicator Set` Z-Wave 命令（所有字节均为十六进制）来指示 Home Assistant 实例识别自身：

```txt
87010003500308500403500506
            ~~    ~~    ~~
```

带有 `~` 下划线的字节也可以是任何其他值。

收到此类命令时，Home Assistant 将在其侧边栏中显示一条通知，说明是哪个节点发送了该命令。

## Home Assistant 会响应查询的 Z-Wave 命令类

下表列出了命令类及其已实现的版本和所需的安全等级。这些是 Home Assistant 在被其他设备查询时会响应的命令类。

| 命令类                 | 版本 | 安全等级  |
| ----------------------------- | ------- | --------------- |
| Association                   | 4       | Highest granted |
| Association Group Information | 3       | Highest granted |
| CRC-16 Encapsulation          | 1       | None            |
| Device Reset Locally          | 1       | Highest granted |
| Firmware Update Meta Data     | 8       | Highest granted |
| Inclusion Controller          | 1       | None            |
| Indicator                     | 4       | Highest granted |
| Manufacturer Specific         | 2       | Highest granted |
| Multi Channel Association     | 5       | Highest granted |
| Multi Command                 | 1       | None            |
| Power Level                   | 1       | Highest granted |
| Security                      | 1       | None            |
| Security 2                    | 1       | None            |
| Supervision                   | 2       | None            |
| Transport Service             | 2       | None            |
| Version                       | 3       | Highest granted |
| Z-Wave Plus Info              | 2       | None            |

{% note %}
对于 Supervision 命令类的有效且受支持的命令，Home Assistant 和 Z-Wave JS 永远不会返回 "Working" 或 "Fail" 状态。
{% endnote %}

## 从 Home Assistant 中移除 Z-Wave JS

这将从 Home Assistant 中移除所有已配对的 Z-Wave 设备及其实体、Z-Wave JS 应用以及 Z-Wave 集成。

### 从 Home Assistant 中移除 Z-Wave JS

1. [将设备从您的 Z-Wave 网络中移除](/home-assistant/integrations/zwave_js/#removing-a-device-from-the-current-z-wave-network)。
   - 对加入您网络的每个设备都执行此操作，使其不再与适配器配对。
   - 设备在与旧适配器保持配对状态时，无法添加到新适配器。
   - 或者，您可以对每个设备恢复出厂设置。请参阅设备手册以了解具体操作方法。
     - 这通常需要在家中找到该设备并按下一个按钮。
2. 移除 Z-Wave 集成。
   - 前往 {% my integrations title="**Settings** > **Devices & services**" %} 并选择集成卡片。
   - 在集成条目旁边，选择三点 {% icon "mdi:dots-vertical" %} 菜单。
   - 选择 **Delete**（删除）。
3. 如果尚未自动删除，请移除 Z-Wave JS 应用。
   - 前往 {% my supervisor_addon addon="core_zwave_js" title="**Settings** > **Apps** > **Z-Wave JS**" %}。
   - 选择 **Uninstall**（卸载）。
   - 决定是否同时删除与该应用相关的数据，还是保留它。
4. 完成。Z-Wave JS 现已从您的 Home Assistant 服务器中完全移除。
   - 您现在可以在新服务器上使用您的 Z-Wave 设备和适配器。
