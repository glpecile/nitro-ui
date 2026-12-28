package com.margelo.nitroui.runtime

import org.junit.Assert.assertTrue
import org.junit.Test

class NitroActivityTest {
  @Test fun retainedWindowCanCallJavaScriptDuringAttachment() {
    var active = false
    var attached = false

    restoreWindow(
      activateRuntime = { active = true },
      showWindow = {
        assertTrue("An ImageLoader can call JS synchronously on attach", active)
        attached = true
      },
    )

    assertTrue(attached)
  }
}
