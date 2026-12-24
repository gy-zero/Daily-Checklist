from playwright.sync_api import sync_playwright
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']); page=b.new_page(); errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.goto('http://localhost:8765');page.locator('.day').first.wait_for();
 for i in range(3):
  f=page.locator('.day').nth(i).locator('form');f.locator('input').fill('task'+str(i));f.locator('button').click()
 assert page.locator('.task').count()==3
 page.locator('summary').nth(0).click();page.locator('summary').nth(1).click();assert page.locator('details[open]').count()==1
 page.locator('h1').click();assert page.locator('details[open]').count()==0
 page.locator('.day').nth(1).get_by_role('button',name='順延至今天').click();assert page.locator('.day').first.locator('.task').count()==2;assert page.locator('.day').nth(1).locator('.rolled_over').count()==1
 page.get_by_role('button',name='Undo 復原').click();assert page.locator('.day').first.locator('.task').count()==1
 page.get_by_role('button',name='Redo 重做').click();assert page.locator('.day').first.locator('.task').count()==2
 page.locator('.day').first.locator('.sortable').first.focus();page.keyboard.press('ArrowDown');assert page.locator('.day').first.locator('.task-text').first.inner_text()=='task1'
 page.reload();assert page.locator('.task').count()==4;assert page.get_by_role('button',name='Redo 重做').is_disabled();assert not errors,errors
 print('browser checks passed');b.close()
