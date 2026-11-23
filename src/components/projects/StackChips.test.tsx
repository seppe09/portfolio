import { render, screen, fireEvent } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { StackChips } from './StackChips'

describe('StackChips component', () => {
  const tools = ['Python', 'Django', 'FastAPI']

  it('renders list of tools', () => {
    render(<StackChips tools={tools} />)
    expect(screen.getByText('Python')).toBeTruthy()
    expect(screen.getByText('Django')).toBeTruthy()
    expect(screen.getByText('FastAPI')).toBeTruthy()
  })

  it('calls onSelectTool when an interactive chip is clicked', () => {
    const handleSelect = vi.fn()
    render(<StackChips tools={tools} activeTool="All" onSelectTool={handleSelect} />)

    const djangoBtn = screen.getByRole('button', { name: 'Django' })
    fireEvent.click(djangoBtn)
    expect(handleSelect).toHaveBeenCalledWith('Django')
  })

  it('toggles tool back to All when clicking active tool', () => {
    const handleSelect = vi.fn()
    render(<StackChips tools={tools} activeTool="Django" onSelectTool={handleSelect} />)

    const djangoBtn = screen.getByRole('button', { name: 'Django' })
    fireEvent.click(djangoBtn)
    expect(handleSelect).toHaveBeenCalledWith('All')
  })
})
