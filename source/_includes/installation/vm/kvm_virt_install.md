- title: KVM (virt-install)
  content: |

    ```bash
    virt-install --name haos --description "Home Assistant OS" --os-variant=generic --ram=4096 --vcpus=2 --disk <PATH TO QCOW2 FILE>,bus=scsi --controller type=scsi,model=virtio-scsi --import --graphics none --boot uefi
    ```

    {% icon "mdi:alert-outline" %} 如果您有要连接的
    USB 加密狗，则需要添加选项 `--hostdev busID.deviceId`。您可以
    通过 `lsusb` 命令发现这些 ID。例如，如果 `lsusb` 的输出为：

    ```bash
       Bus 004 Device 001: ID 1d6b:0003 Linux Foundation 3.0 root hub
       Bus 003 Device 004: ID 30c9:0052 Luxvisions Innotech Limited Integrated RGB Camera
       Bus 003 Device 003: ID 1a86:55d4 QinHeng Electronics SONOFF Zigbee 3.0 USB Dongle Plus V2
       Bus 003 Device 002: ID 06cb:00fc Synaptics, Inc.
       Bus 003 Device 005: ID 8087:0033 Intel Corp.
       Bus 003 Device 001: ID 1d6b:0002 Linux Foundation 2.0 root hub
       Bus 002 Device 001: ID 1d6b:0003 Linux Foundation 3.0 root hub
       Bus 001 Device 001: ID 1d6b:0002 Linux Foundation 2.0 root hub
    ```

    您可以在 `Bus 003 Device 003` 处识别出 Sonoff 加密狗。因此，安装虚拟机的命令将变为：

    ```bash
    virt-install --name haos --description "Home Assistant OS" --os-variant=generic --ram=4096 --vcpus=2 --disk <PATH TO QCOW2 FILE>,bus=scsi --controller type=scsi,model=virtio-scsi --import --graphics none --boot uefi --hostdev 003.003
    ```

    请注意，此配置（总线 003，设备 003）只是一个示例，您的加密狗可能位于其他总线和/或具有其他设备 ID。
    请使用 `lsusb` 检查您的 USB 加密狗的正确 ID。
