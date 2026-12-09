## 刷写 ODROID-N2+

通过板子正面的 USB-OTG 接口将设备直接连接到电脑，即可将 Home Assistant 刷写到 ODROID-N2+。该设备内置 Petitboot 引导加载程序，可使 ODROID-N2+ 的存储器像 U 盘一样显示。

_所有这些说明同样适用于 ODROID-N2（非 plus 版本）。_

### 所需物品

要使用 Petitboot 和 OTG-USB 刷写 eMMC，您需要以下物品：

- HDMI 线缆和显示器
- USB 键盘
- USB 2.0 转 micro-USB 线缆
- 如果您的板子来自 Home Assistant Blue：需要 2 号内六角扳手来打开外壳

### 启用 SPI 启动模式

要启用 SPI 启动模式：

1. 拔掉电源线，关闭 ODROID-N2+ 的电源。
2. 拆下外壳。

   ![拆下外壳后的照片](/home-assistant/images/hassio/screenshots/case-removed.jpg)

3. 找到启动模式切换开关，将其从 MMC 拨到 SPI。

   ![SPI 切换开关的照片](/home-assistant/images/hassio/screenshots/toggle_spi.jpg)
   
4. 通过板子正面的 USB-OTG 端口将 ODROID-N2+ 直接连接到电脑。
5. 将 USB 键盘和显示器（通过 HDMI）连接到您的 ODROID-N2+。
6. 插上电源线，为 ODROID-N2+ 通电。

### 启用 U 盘模式

ODROID-N2+ 设置为 SPI 启动模式并通电后，会启动进入终端。要启用 U 盘模式：

1. 从菜单中选择 `Exit to shell`。

   ![退出到 shell](/home-assistant/images/hassio/screenshots/exit-shell.png)

{% note %}
使用命令行时，可能会返回以下消息：
`can't access tty; job control turned off.`
您可以放心忽略此消息并继续进行安装
{% endnote %}

1. 在控制台中使用以下命令确认存储设备节点：

   ```bash
   ls /dev/mmc*
   ```

2. 使用 `ums` 命令将 ODROID-N2+ 上的存储设备设置为大容量存储设备（USB 大容量存储模式）。
这会将 ODROID-N2+ 和 OTG 配置为读卡器：

   ```bash
   ums /dev/mmcblk0
   ```

### 刷写 Home Assistant

1. 通过 ODROID-N2+ 正面的 micro-USB 端口将 ODROID-N2+ 连接到电脑。
2. 当 ODROID-N2 被识别为 USB 连接的存储设备后，您可以使用 [Etcher](https://www.balena.io/etcher/) 刷写 eMMC。
   - 使用适用于 [ODROID-N2+](https://github.com/home-assistant/operating-system/releases/download/{{site.data.version_data.hassos['odroid-n2']}}/haos_odroid-n2-{{site.data.version_data.hassos['odroid-n2']}}.img.xz) 的最新稳定版 Home Assistant OS（haos_odroid-n2-{{site.data.version_data.hassos['odroid-n2']}}.img.xz）。
   - 在 Balena 中，使用**从文件刷写**。**从 URL 刷写**并非在所有系统上都能使用。

3. 刷写过程完成后，将 ODROID-N2+ 从电脑上断开。
   - 拔掉电源线。
   - 拔掉 USB 和 HDMI 线缆。
   - 确保将启动模式切换开关拨回 MMC。

4. 将 ODROID 装回外壳。
5. 使用以太网线缆将 ODROID-N2+ 连接到网络，确保可以访问互联网，然后插上电源。

6. 如果您的路由器支持 mDNS，您可以通过 `http://homeassistant.local`. 访问您的安装实例
   - 如果您的网络不支持 mDNS，则必须使用 ODROID-N2+ 的 IP 地址来代替 `homeassistant.local`。例如，`http://192.168.0.9`.
   - 您应该可以在路由器的管理界面中找到 ODROID-N2+ 的 IP 地址。
   - 如果 Home Assistant 未使用默认的 http 端口，请在地址后添加 `:8123`。例如，`http://homeassistant.local:8123`.
7. 继续[入门引导](/home-assistant/getting-started/onboarding/)。
