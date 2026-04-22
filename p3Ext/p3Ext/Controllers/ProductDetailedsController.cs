using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.EntityFrameworkCore;
using p3Ext;
using p3Ext.Models;

namespace p3Ext.Controllers
{
    public class ProductDetailedsController : Controller
    {
        private readonly ApplicationDbContext _context;

        public ProductDetailedsController(ApplicationDbContext context)
        {
            _context = context;
        }

        // GET: ProductDetaileds
        public async Task<IActionResult> Index()
        {
            if (HttpContext.Session.GetString("user") == null){
                return RedirectToAction("Login");
            }

            ViewBag.email = HttpContext.Session.GetString("user");

            return View(await _context.ProductDetailed.ToListAsync());
        }

        // GET: ProductDetaileds/Details/5
        public async Task<IActionResult> Details(int? id)
        {
            if (id == null)
            {
                return NotFound();
            }

            var productDetailed = await _context.ProductDetailed
                .FirstOrDefaultAsync(m => m.Id == id);
            if (productDetailed == null)
            {
                return NotFound();
            }

            return View(productDetailed);
        }

        // GET: ProductDetaileds/Create
        public IActionResult Create()
        {
            if (HttpContext.Session.GetString("user") == null){
                return RedirectToAction("Login");
            }
            return View();
        }

        // POST: ProductDetaileds/Create
        // To protect from overposting attacks, enable the specific properties you want to bind to.
        // For more details, see http://go.microsoft.com/fwlink/?LinkId=317598.
        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Create([Bind("Id,Product,Price,Category")] ProductDetailed productDetailed)
        {
            if (ModelState.IsValid)
            {
                _context.Add(productDetailed);
                await _context.SaveChangesAsync();
                return RedirectToAction(nameof(Index));
            }
            return View(productDetailed);
        }

        // GET: ProductDetaileds/Edit/5
        public async Task<IActionResult> Edit(int? id)
        {
            if (id == null)
            {
                return NotFound();
            }

            var productDetailed = await _context.ProductDetailed.FindAsync(id);
            if (productDetailed == null)
            {
                return NotFound();
            }
            return View(productDetailed);
        }

        // POST: ProductDetaileds/Edit/5
        // To protect from overposting attacks, enable the specific properties you want to bind to.
        // For more details, see http://go.microsoft.com/fwlink/?LinkId=317598.
        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Edit(int id, [Bind("Id,Product,Price,Category")] ProductDetailed productDetailed)
        {
            if (id != productDetailed.Id)
            {
                return NotFound();
            }

            if (ModelState.IsValid)
            {
                try
                {
                    _context.Update(productDetailed);
                    await _context.SaveChangesAsync();
                }
                catch (DbUpdateConcurrencyException)
                {
                    if (!ProductDetailedExists(productDetailed.Id))
                    {
                        return NotFound();
                    }
                    else
                    {
                        throw;
                    }
                }
                return RedirectToAction(nameof(Index));
            }
            return View(productDetailed);
        }

        // GET: ProductDetaileds/Delete/5
        public async Task<IActionResult> Delete(int? id)
        {
            if (id == null)
            {
                return NotFound();
            }

            var productDetailed = await _context.ProductDetailed
                .FirstOrDefaultAsync(m => m.Id == id);
            if (productDetailed == null)
            {
                return NotFound();
            }

            return View(productDetailed);
        }

        // POST: ProductDetaileds/Delete/5
        [HttpPost, ActionName("Delete")]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> DeleteConfirmed(int id)
        {
            var productDetailed = await _context.ProductDetailed.FindAsync(id);
            if (productDetailed != null)
            {
                _context.ProductDetailed.Remove(productDetailed);
            }

            await _context.SaveChangesAsync();
            return RedirectToAction(nameof(Index));
        }

        private bool ProductDetailedExists(int id)
        {
            return _context.ProductDetailed.Any(e => e.Id == id);
        }
    }
}
