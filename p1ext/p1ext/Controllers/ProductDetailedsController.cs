using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.EntityFrameworkCore;
using p1ext;
using p1ext.Models;

namespace p1ext.Controllers
{
    public class ProductDetailedsController : Controller
    {
        private readonly ApplicationDbcontext _context;

        public ProductDetailedsController(ApplicationDbcontext context)
        {
            _context = context;
        }

      

        // GET: ProductDetaileds
        public async Task<IActionResult> Index()
        {
            var products = _context.ProductDetailed.ToList();
            return View(products);
        }

        // GET: ProductDetaileds/Details/5
        public async Task<IActionResult> Details(int? id)
        {
            if (id == null)
            {
                return NotFound();
            }

            var productDetailed = await _context.ProductDetailed
                .FirstOrDefaultAsync(m => m.ProductId == id);
            if (productDetailed == null)
            {
                return NotFound();
            }

            return View(productDetailed);
        }

        // GET: ProductDetaileds/Create
        public IActionResult Create()
        {
            return View();
        }

        // POST: ProductDetaileds/Create
        // To protect from overposting attacks, enable the specific properties you want to bind to.
        // For more details, see http://go.microsoft.com/fwlink/?LinkId=317598.
        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Create([Bind("ProductId,ProductName,category,price")] ProductDetailed productDetailed)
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
        public async Task<IActionResult> Edit(int id, [Bind("ProductId,ProductName,category,price")] ProductDetailed productDetailed)
        {
            if (id != productDetailed.ProductId)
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
                    if (!ProductDetailedExists(productDetailed.ProductId))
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
                .FirstOrDefaultAsync(m => m.ProductId == id);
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
            return _context.ProductDetailed.Any(e => e.ProductId == id);
        }
    }
}
